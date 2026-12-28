'use client'

import { useCallback, useEffect, useState } from 'react'
import { Bell, BellOff, Share, SquarePlus } from 'lucide-react'
import { nomCourt } from '@/lib/espace-logique'
import { CLE_VAPID_PUBLIQUE, cleVapidVersOctets, etatNotif } from '@/lib/espace-notif'
import type { EtatNotif } from '@/lib/espace-notif'
import { carte, reponse, touche } from './commun'

/* Notification iPhone (08/12/2026). Sur iPhone, le push n'existe que si l'Espace est ajouté à l'écran d'accueil (iOS 16.4
   et plus) et la permission ne se demande qu'au toucher d'un bouton. L'abonnement est propre à l'adresse du site :
   la préversion et 123digital.fr ont chacune le leur.

   La clé d'Espace ne voyage jamais dans une notification. La page confie son chemin au service worker (IndexedDB, nom fixe) ;
   au toucher, le service worker le relit pour rouvrir l'Espace. */

const IDB = 'espace-notif'
const MAGASIN = 'kv'

function ouvrirIdb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const r = indexedDB.open(IDB, 1)
    r.onupgradeneeded = () => r.result.createObjectStore(MAGASIN)
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  })
}

async function confierChemin(chemin: string | null) {
  try {
    const db = await ouvrirIdb()
    await new Promise<void>((resolve, reject) => {
      const t = db.transaction(MAGASIN, 'readwrite')
      if (chemin) t.objectStore(MAGASIN).put(chemin, 'chemin')
      else t.objectStore(MAGASIN).delete('chemin')
      t.oncomplete = () => resolve()
      t.onerror = () => reject(t.error)
    })
    db.close()
  } catch {}
}

const libelleAppareil = () => {
  const ua = navigator.userAgent
  const appareil = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : 'Appareil'
  return `${appareil}, ${location.host}`.slice(0, 80)
}

export function Notifications({ cle }: { cle: string }) {
  const [etat, setEtat] = useState<EtatNotif | 'attente'>('attente')
  const [message, setMessage] = useState('')
  const [occupe, setOccupe] = useState(false)
  const rangement = `espace-notif-${nomCourt(cle)}`

  const envoyer = useCallback(
    async (corps: Record<string, unknown>) => {
      const r = await fetch('/api/espace', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...corps, cle }),
        cache: 'no-store',
        signal: AbortSignal.timeout(25000),
      })
      const j = (await r.json()) as { ok?: boolean }
      return !!j.ok
    },
    [cle],
  )

  const enregistrer = useCallback(
    async (sub: PushSubscription) => {
      const ok = await envoyer({ action: 'abonnement', abonnement: sub.toJSON(), appareil: libelleAppareil() })
      if (ok) try { localStorage.setItem(rangement, sub.endpoint) } catch {}
      return ok
    },
    [envoyer, rangement],
  )

  /* À l'ouverture : on confie le chemin, on regarde où en est l'abonnement, et on le répare sans bruit s'il a disparu
     (iOS peut le renouveler) tant que la permission est déjà donnée. */
  useEffect(() => {
    let vivant = true
    ;(async () => {
      const standalone = (navigator as Navigator & { standalone?: boolean }).standalone === true || window.matchMedia('(display-mode: standalone)').matches
      const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
      const env = {
        sw: 'serviceWorker' in navigator,
        push: 'PushManager' in window,
        notification: 'Notification' in window,
        ios,
        standalone,
        permission: ('Notification' in window ? Notification.permission : 'default') as NotificationPermission,
        abonne: false,
      }
      if (env.sw && env.push && env.notification) {
        await confierChemin(location.pathname.replace(/\/$/, ''))
        try {
          const reg = await navigator.serviceWorker.ready
          let sub = await reg.pushManager.getSubscription()
          if (!sub && env.permission === 'granted') {
            sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: cleVapidVersOctets(CLE_VAPID_PUBLIQUE) })
          }
          if (sub) {
            let dernier = ''
            try { dernier = localStorage.getItem(rangement) || '' } catch {}
            if (dernier !== sub.endpoint) await enregistrer(sub)
            env.abonne = true
          }
        } catch {}
      }
      if (vivant) setEtat(etatNotif(env))
    })()
    return () => { vivant = false }
  }, [enregistrer, rangement])

  /* Au toucher : la permission se demande ici, dans le geste, et nulle part ailleurs. */
  const activer = async () => {
    if (occupe) return
    setOccupe(true)
    setMessage('')
    try {
      const permission = await Notification.requestPermission()
      if (permission !== 'granted') {
        setEtat(permission === 'denied' ? 'refusee' : 'a-activer')
        return
      }
      await confierChemin(location.pathname.replace(/\/$/, ''))
      const reg = await navigator.serviceWorker.ready
      const sub = (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: cleVapidVersOctets(CLE_VAPID_PUBLIQUE) }))
      if (await enregistrer(sub)) setEtat('active')
      else setMessage('Pas enregistré. Réessaie dans un instant.')
    } catch {
      setMessage('Je n’ai pas pu activer les notifications. Réessaie dans un instant.')
    } finally {
      setOccupe(false)
    }
  }

  const desactiver = async () => {
    if (occupe) return
    setOccupe(true)
    setMessage('')
    try {
      const reg = await navigator.serviceWorker.ready
      const sub = await reg.pushManager.getSubscription()
      if (sub) {
        const endpoint = sub.endpoint
        await sub.unsubscribe()
        try { localStorage.removeItem(rangement) } catch {}
        await envoyer({ action: 'desabonnement', endpoint }).catch(() => false)
      }
      setEtat('a-activer')
    } catch {
      setMessage('Je n’ai pas pu les désactiver. Réessaie dans un instant.')
    } finally {
      setOccupe(false)
    }
  }

  if (etat === 'attente' || etat === 'indisponible') return null

  return (
    <section aria-labelledby="titre-notif" className={`${carte} mt-8`}>
      <h2 id="titre-notif" className="flex items-center gap-2 text-[18px] font-extrabold leading-tight">
        {etat === 'refusee' ? <BellOff size={22} aria-hidden /> : <Bell size={22} aria-hidden />} Notifications sur ton téléphone
      </h2>
      {etat === 'ajouter-ecran' && (
        <div className="mt-2 text-[16px] leading-snug" style={{ color: 'var(--ink-2)' }}>
          <p>Pour être prévenu quand une question t’attend, ajoute d’abord l’Espace à ton écran d’accueil.</p>
          <ol className="mt-2 flex flex-col gap-2">
            <li className="flex items-center gap-2"><Share size={20} aria-hidden className="shrink-0" /> <span>1. Dans Safari, touche le bouton Partager.</span></li>
            <li className="flex items-center gap-2"><SquarePlus size={20} aria-hidden className="shrink-0" /> <span>2. Choisis « Sur l’écran d’accueil », puis ouvre l’Espace depuis sa nouvelle icône.</span></li>
          </ol>
        </div>
      )}
      {etat === 'a-activer' && (
        <>
          <p className="mt-2 text-[16px] leading-snug" style={{ color: 'var(--ink-2)' }}>Quand une question t’attend, ton téléphone sonne. Un toucher ouvre « À décider ».</p>
          <button type="button" onClick={activer} disabled={occupe} className={`btn-plein ${reponse} ${touche} mt-4 disabled:opacity-60`}>
            {occupe ? 'Un instant…' : 'Activer les notifications'}
          </button>
        </>
      )}
      {etat === 'refusee' && (
        <p className="mt-2 text-[16px] leading-snug" style={{ color: 'var(--ink-2)' }}>
          Les notifications sont coupées pour l’Espace. Dans les Réglages de l’iPhone, ouvre Notifications, puis Espace, et choisis « Autoriser les notifications ».
        </p>
      )}
      {etat === 'active' && (
        <>
          <p className="mt-2 text-[16px] leading-snug" style={{ color: 'var(--ink-2)' }}>C’est activé sur cet appareil.</p>
          <button type="button" onClick={desactiver} disabled={occupe} className={`btn-contour ${reponse} ${touche} mt-4 disabled:opacity-60`}>
            {occupe ? 'Un instant…' : 'Désactiver sur cet appareil'}
          </button>
        </>
      )}
      {message && <p role="alert" className="mt-3 text-[15px] font-bold" style={{ color: '#9A5B00' }}>{message}</p>}
    </section>
  )
}
