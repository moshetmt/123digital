'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import type { Chantier, Decision, Donnees, Idee, Opportunite } from '@/lib/espace'
import { ajouterALaFile, changements, empreinteDe, estEcriture, nomCourt, peutEtreMiseEnFile, retirerDeLaFile } from '@/lib/espace-logique'
import type { Changement, Empreinte, EnvoiEnFile } from '@/lib/espace-logique'
import { BROUILLON, CACHE, Panne, agentDecision, aRepondu, carte, dateCourte, parisIso } from './commun'
import type { Reponse } from './commun'
import { Bandeau, BarreOnglets, EnTete } from './Barre'
import { HorsLigne } from './HorsLigne'
import type { Compteurs } from './Barre'
import { EcranMessage } from './Message'
import { Decider, SOUS_VUES, calculerDecider } from './Decider'
import type { SousVue } from './Decider'
import { Chantiers, lignesChantiers } from './Chantiers'
import { Etudes, etudesDe } from './Etudes'
import { Journal, useJournal } from './Journal'
import { Resultats } from './Recherche'
import { Notifications } from './Notifications'
import { useRoute } from './navigation'
import type { Onglet } from './navigation'

/* Espace 123digital, refonte du 08/12/2026. Retour de Moshé : « trop long à faire défiler, je ne retrouve rien,
   c'est moche ou fade, c'est mal pensé ». Un seul fil de 16 écrans devient 4 onglets (À décider, Chantiers, Études,
   Journal), une recherche, un bouton rond pour parler à Claude et une annulation de 6 secondes après chaque réponse.
   Ce fichier garde l'état, le chargement, les écritures et la navigation ; chaque onglet a son fichier.
   Mêmes données, même API, mêmes actions qu'avant : seul l'affichage change. */

const DELAI_ANNULER = 6000
type Vu = { le: string; empreinte: Empreinte; ici: string[] }

type Attente = { timer: number; envoyer: (garder?: boolean) => Promise<void>; annuler: () => void; libelle: string }

export function EspaceApp({ cle, demo }: { cle: string; demo: boolean }) {
  const [d, setD] = useState<Donnees | null>(null)
  const [etat, setEtat] = useState<'charge' | 'ok' | 'cle' | 'branchement' | 'reseau'>('charge')
  const [lent, setLent] = useState(false)
  const [toast, setToast] = useState('')
  const [sortantes, setSortantes] = useState<string[]>([])
  const [enAttente, setEnAttente] = useState<{ id: string; libelle: string }[]>([])
  const [messageOuvert, setMessageOuvert] = useState(false)
  const [brouillon, setBrouillon] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [erreurMessage, setErreurMessage] = useState('')
  const [ouverts, setOuverts] = useState<string[]>([])
  const [marque, setMarque] = useState('')
  const [recherche, setRecherche] = useState('')
  const [champOuvert, setChampOuvert] = useState(false)
  const [clientJournal, setClientJournal] = useState('')
  const [horsLigne, setHorsLigne] = useState(false)
  const [file, setFile] = useState<EnvoiEnFile[]>([])
  const [donneesLe, setDonneesLe] = useState('')
  const [vu, setVu] = useState<Vu | null | undefined>(undefined) // undefined = pas encore lu, null = première visite
  const route = useRoute()

  /* Tout ce que l'Espace garde sur le téléphone est rangé sous un nom court non réversible, jamais sous la clé elle-même.
     La démonstration a son propre rangement : elle ne se mélange pas avec le vrai cache. */
  const nom = useMemo(() => (demo ? 'demo' : nomCourt(cle)), [cle, demo])
  const rangement = useMemo(
    () => ({ cache: demo ? `${CACHE}-demo` : CACHE, cacheLe: `${CACHE}-le-${nom}`, file: `${CACHE}-file-${nom}`, vu: `${CACHE}-vu-${nom}` }),
    [demo, nom],
  )

  const minuterieToast = useRef<number | undefined>(undefined)
  const occupe = useRef(new Set<string>()) // identifiants en cours d'envoi : un double appui n'écrit qu'une fois
  const enVol = useRef(0) // écritures en cours ou en attente d'annulation : une relecture ne doit pas défaire l'écran
  const attente = useRef(new Map<string, Attente>())
  const idMessage = useRef('')
  const messageEnCours = useRef(false)
  const viderEnCours = useRef(false)

  const lireFile = useCallback((): EnvoiEnFile[] => {
    try {
      const x = JSON.parse(localStorage.getItem(rangement.file) || '[]')
      return Array.isArray(x) ? x : []
    } catch {
      return []
    }
  }, [rangement.file])
  const ecrireFile = useCallback(
    (f: EnvoiEnFile[]) => {
      try {
        if (f.length) localStorage.setItem(rangement.file, JSON.stringify(f))
        else localStorage.removeItem(rangement.file)
      } catch {}
      setFile(f)
    },
    [rangement.file],
  )
  const sauverVu = useCallback(
    (v: Vu) => {
      try { localStorage.setItem(rangement.vu, JSON.stringify(v)) } catch {}
      setVu(v)
    },
    [rangement.vu],
  )

  const dire = useCallback((t: string, ms = 3500) => {
    window.clearTimeout(minuterieToast.current)
    setToast(t)
    if (ms > 0) minuterieToast.current = window.setTimeout(() => setToast(''), ms)
  }, [])

  /* Clé refusée : on n'en garde rien sur le téléphone (données, file, cache de page du service worker). */
  const oublierCle = useCallback(() => {
    try {
      for (const k of Object.values(rangement)) localStorage.removeItem(k)
    } catch {}
    navigator.serviceWorker?.controller?.postMessage({ type: 'oublier', chemin: window.location.pathname })
  }, [rangement])

  const brut = useCallback(
    async (corps: Record<string, unknown>, garder = false) => {
      const r = await fetch('/api/espace', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...corps, cle }),
        cache: 'no-store',
        keepalive: garder,
        signal: garder ? undefined : AbortSignal.timeout(25000),
      })
      return (await r.json()) as Reponse
    },
    [cle],
  )

  /* Envoi des écritures gardées pendant une coupure : une par une, dans l'ordre, chacune retirée de la file seulement
     quand le serveur l'a prise. Un verrou du navigateur (Web Locks) empêche deux onglets ou deux ouvertures de la page
     d'envoyer la même file en même temps. Renvoie le nombre d'envois réussis. */
  const vider = useCallback(async () => {
    if (viderEnCours.current || !navigator.onLine || !lireFile().length) return 0
    viderEnCours.current = true
    let envoyes = 0
    const travail = async () => {
      for (;;) {
        const t = lireFile()[0]
        if (!t) break
        let r: Reponse
        try {
          r = await brut(t.corps)
        } catch {
          break // pas de réseau : la file reste telle quelle
        }
        if (!r.ok && (r.error === 'reseau' || r.error === 'branchement')) break
        ecrireFile(retirerDeLaFile(lireFile(), t.id)) // pris, ou refusé pour de bon (clé, action) : dans les deux cas on ne le rejoue pas
        if (r.ok) envoyes += 1
      }
    }
    try {
      if (navigator.locks) await navigator.locks.request(`espace-file-${nom}`, travail)
      else await travail()
    } finally {
      viderEnCours.current = false
    }
    return envoyes
  }, [brut, lireFile, ecrireFile, nom])

  /* Toute écriture passe ici. Sans réseau (ou si la requête n'a jamais obtenu de réponse et peut être rejouée sans dégât),
     elle va dans la file du téléphone et l'écran reste comme si elle était partie. */
  const appeler = useCallback(
    async (corps: Record<string, unknown>, garder = false) => {
      const action = String(corps.action ?? '')
      const ecriture = estEcriture(action)
      const enfiler = () => {
        ecrireFile(ajouterALaFile(lireFile(), corps))
        return { ok: true, enFile: true } as Reponse
      }
      // File déjà non vide : la nouvelle écriture se met derrière, l'ordre est gardé.
      if (ecriture && lireFile().length) {
        const r = enfiler()
        void vider()
        return r
      }
      try {
        if (ecriture && !navigator.onLine) throw new TypeError('hors ligne')
        return await brut(corps, garder)
      } catch (e) {
        if (peutEtreMiseEnFile(action, !navigator.onLine, e instanceof TypeError)) return enfiler()
        throw e
      }
    },
    [brut, lireFile, ecrireFile, vider],
  )
  const journal = useJournal(appeler, demo)
  const chargerJournal = journal.charger

  const charger = useCallback(async () => {
    setEtat('charge')
    try {
      await vider() // ce qui attendait le réseau part avant de relire, sinon la relecture défait les réponses gardées
      const r = await appeler({ action: 'donnees' })
      if (r.ok) {
        if (enVol.current === 0 && !lireFile().length) setD(r)
        setEtat('ok')
        const le = parisIso(new Date())
        try {
          localStorage.setItem(rangement.cache, JSON.stringify(r))
          localStorage.setItem(rangement.cacheLe, le)
        } catch {}
        setDonneesLe(le)
      } else {
        setEtat(r.error === 'cle' ? 'cle' : r.error === 'branchement' ? 'branchement' : 'reseau')
        if (r.error === 'cle') oublierCle()
      }
    } catch {
      setEtat('reseau')
    }
  }, [appeler, vider, lireFile, rangement, oublierCle])

  useEffect(() => {
    try {
      // Ce que le téléphone avait gardé s'affiche tout de suite, avant la réponse de Google.
      const c = localStorage.getItem(rangement.cache)
      const b = JSON.parse(localStorage.getItem(BROUILLON) || 'null')
      const le = localStorage.getItem(rangement.cacheLe) || ''
      const v = JSON.parse(localStorage.getItem(rangement.vu) || 'null')
      queueMicrotask(() => {
        setFile(lireFile())
        setDonneesLe(le)
        setVu(v && v.empreinte ? v : null)
        if (c) setD(JSON.parse(c))
        if (b && typeof b.texte === 'string') {
          setBrouillon(b.texte)
          idMessage.current = String(b.id || '')
        }
      })
    } catch {}
    queueMicrotask(() => void charger())
    const visible = () => document.visibilityState === 'visible' && charger()
    document.addEventListener('visibilitychange', visible)
    return () => document.removeEventListener('visibilitychange', visible)
  }, [charger, demo, rangement, lireFile])

  /* Coupure et retour du réseau, file partagée entre onglets, enregistrement du service worker de l'Espace. */
  useEffect(() => {
    const maj = () => setHorsLigne(!navigator.onLine)
    const retour = () => {
      maj()
      void vider().then((n) => {
        if (n > 0) {
          dire(n > 1 ? `${n} envois partis` : 'Envoi parti')
          void charger()
        }
      })
    }
    maj()
    const stockage = (e: StorageEvent) => e.key === rangement.file && setFile(lireFile())
    window.addEventListener('online', retour)
    window.addEventListener('offline', maj)
    window.addEventListener('storage', stockage)
    // Portée /espace/ seulement : le service worker ne voit jamais le reste du site 123digital.fr.
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/espace/sw.js', { scope: '/espace/' }).catch(() => {})
    return () => {
      window.removeEventListener('online', retour)
      window.removeEventListener('offline', maj)
      window.removeEventListener('storage', stockage)
    }
  }, [vider, charger, dire, lireFile, rangement.file])

  /* Un cache gardé en attente d'envoi doit montrer les réponses déjà données, même si la page se recharge hors ligne. */
  useEffect(() => {
    if (d && file.length) try { localStorage.setItem(rangement.cache, JSON.stringify(d)) } catch {}
  }, [d, file.length, rangement.cache])

  /* Première visite : on pose l'empreinte de départ sans rien annoncer (tout serait « nouveau »). */
  useEffect(() => {
    if (vu === null && d && etat === 'ok') queueMicrotask(() => sauverVu({ le: parisIso(new Date()), empreinte: empreinteDe(d), ici: [] }))
  }, [vu, d, etat, sauverVu])

  /* Quitter l'appli (autre appli, verrouillage, fermeture) avec des réponses encore annulables : elles partent tout de suite. */
  useEffect(() => {
    const vider = () => Array.from(attente.current.values()).forEach((a) => void a.envoyer(true))
    const cache = () => document.visibilityState === 'hidden' && vider()
    document.addEventListener('visibilitychange', cache)
    window.addEventListener('pagehide', vider)
    return () => {
      document.removeEventListener('visibilitychange', cache)
      window.removeEventListener('pagehide', vider)
    }
  }, [])

  useEffect(() => {
    if (etat !== 'charge') return
    const t = window.setTimeout(() => setLent(true), 6000)
    return () => {
      window.clearTimeout(t)
      setLent(false)
    }
  }, [etat])

  /* Le journal se charge à l'ouverture de l'onglet, une fois. */
  useEffect(() => {
    if (route.onglet === 'journal' && journal.jours === 0 && !journal.charge && !journal.erreur) void chargerJournal(0)
  }, [route.onglet, journal.jours, journal.charge, journal.erreur, chargerJournal])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route.onglet])

  /* Toucher d'une notification alors que l'Espace est déjà ouvert : le service worker demande l'onglet À décider. */
  const { aller: allerRoute } = route
  useEffect(() => {
    const sw = navigator.serviceWorker
    if (!sw) return
    const ecoute = (e: MessageEvent) => {
      if (e.data && e.data.type === 'aller') allerRoute('decider')
    }
    sw.addEventListener('message', ecoute)
    return () => sw.removeEventListener('message', ecoute)
  }, [allerRoute])

  /* Écriture optimiste immédiate : l'écran change tout de suite (appliquer), et revient (annuler) si l'envoi échoue. */
  const ecrire = async (corps: Record<string, unknown>, appliquer: (x: Donnees) => Donnees, annuler: (x: Donnees) => Donnees, merci: string) => {
    setD((p) => (p ? appliquer(p) : p))
    noterIci(corps.id)
    enVol.current += 1
    dire('Envoi…', 0)
    try {
      const r = await appeler(corps)
      if (!r.ok) throw new Error(r.error)
      dire(merciOuFile(r, merci))
      return r
    } catch {
      setD((p) => (p ? annuler(p) : p))
      dire('Pas envoyé. Réessaie dans un instant.', 5000)
      return null
    } finally {
      enVol.current -= 1
    }
  }

  /* Une seule écriture par élément, même si le doigt tape deux fois. animer = la carte se replie avant l'envoi. */
  const traiter = (id: string, animer: boolean, fn: () => Promise<unknown>) => {
    if (occupe.current.has(id)) return
    occupe.current.add(id)
    if (animer) setSortantes((s) => [...s, id])
    window.setTimeout(async () => {
      try {
        await fn()
      } finally {
        occupe.current.delete(id)
        setSortantes((s) => s.filter((x) => x !== id))
      }
    }, animer ? 260 : 0)
  }

  /* Réponse d'une carte : la carte se replie, puis un bandeau « Annuler » pendant 6 secondes avant l'envoi réel.
     Annuler remet la carte et n'envoie rien. */
  const differer = (id: string, libelle: string, corps: Record<string, unknown>, appliquer: (x: Donnees) => Donnees, annuler: (x: Donnees) => Donnees, merci: string) => {
    if (occupe.current.has(id)) return
    occupe.current.add(id)
    setSortantes((s) => [...s, id])
    window.setTimeout(() => {
      setSortantes((s) => s.filter((x) => x !== id))
      setD((p) => (p ? appliquer(p) : p))
      noterIci(corps.id)
      enVol.current += 1
      const retirer = () => setEnAttente((l) => l.filter((x) => x.id !== id))
      const envoyer = async (garder = false) => {
        const a = attente.current.get(id)
        if (!a) return
        attente.current.delete(id)
        window.clearTimeout(a.timer)
        retirer()
        try {
          const r = await appeler(corps, garder)
          if (!r.ok) throw new Error(r.error)
          dire(merciOuFile(r, merci))
        } catch {
          setD((p) => (p ? annuler(p) : p))
          dire('Pas envoyé. Réessaie dans un instant.', 5000)
        } finally {
          enVol.current -= 1
          occupe.current.delete(id)
        }
      }
      const timer = window.setTimeout(() => void envoyer(), DELAI_ANNULER)
      attente.current.set(id, {
        timer,
        envoyer,
        libelle,
        annuler: () => {
          window.clearTimeout(timer)
          attente.current.delete(id)
          retirer()
          setD((p) => (p ? annuler(p) : p))
          enVol.current -= 1
          occupe.current.delete(id)
          dire('Annulé, rien n’est envoyé', 2500)
        },
      })
      setEnAttente((l) => [...l.filter((x) => x.id !== id), { id, libelle }])
    }, 260)
  }

  const maintenant = () => parisIso(new Date())
  /* Une réponse donnée ici n'a pas à revenir dans « Depuis ta dernière visite ». */
  const noterIci = (id: unknown) => {
    if (typeof id !== 'string' || !vu || vu.ici.includes(id)) return
    sauverVu({ ...vu, ici: [...vu.ici, id] })
  }
  const merciOuFile = (r: Reponse | null, merci: string) =>
    r?.enFile ? 'Gardé sur ton téléphone, ça partira au retour du réseau' : demo ? `${merci} (démonstration, rien d’envoyé)` : merci

  const pourDecision = (dec: Decision, lettre: string) => ({
    corps: { action: 'repondre', id: dec.id, choix: lettre },
    appliquer: (x: Donnees): Donnees => ({ ...x, decisions: x.decisions.map((y) => (y.id === dec.id ? { ...y, reponse: lettre, reponduLe: maintenant() } : y)) }),
    annuler: (x: Donnees): Donnees => ({ ...x, decisions: x.decisions.map((y) => (y.id === dec.id ? { ...y, reponse: dec.reponse, reponduLe: dec.reponduLe } : y)) }),
  })
  const repondre = (dec: Decision, lettre: string) => {
    const o = pourDecision(dec, lettre)
    differer(dec.id, lettre === 'plus-tard' ? 'Je te le redemande demain' : 'Réponse notée', o.corps, o.appliquer, o.annuler, 'Réponse enregistrée')
  }
  const repondreDirect = (dec: Decision, lettre: string, animer = false) => {
    const o = pourDecision(dec, lettre)
    traiter(dec.id, animer, () => ecrire(o.corps, o.appliquer, o.annuler, 'Réponse enregistrée'))
  }
  /* « Autre réponse » : le texte part d'abord comme message (avec l'identifiant de la question), puis la question est marquée répondue.
     Pas d'annulation ici : « Envoyer ma réponse » est un geste voulu et le message est déjà parti. */
  const repondreLibre = async (dec: Decision, lettre: string, texte: string) => {
    try {
      const r = await appeler({ action: 'message', id: 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), texte: `[${dec.id}] ${texte}`.slice(0, 1900) })
      if (!r.ok) throw new Error(r.error)
    } catch {
      return false
    }
    repondreDirect(dec, lettre, true)
    return true
  }

  const pourChantier = (ch: Chantier, oui: 'oui' | 'non' | 'plus-tard') => ({
    corps: { action: 'chantier', id: ch.id, choix: oui },
    appliquer: (x: Donnees): Donnees => ({ ...x, chantiers: x.chantiers.map((y) => (y.id === ch.id ? { ...y, reponse: oui, repondu_le: maintenant() } : y)) }),
    annuler: (x: Donnees): Donnees => ({ ...x, chantiers: x.chantiers.map((y) => (y.id === ch.id ? { ...y, reponse: ch.reponse ?? '', repondu_le: ch.repondu_le ?? '' } : y)) }),
  })
  const repondreChantier = (ch: Chantier, oui: 'oui' | 'non' | 'plus-tard') => {
    const o = pourChantier(ch, oui)
    differer(ch.id, oui === 'oui' ? 'Go noté' : oui === 'non' ? 'Non noté' : 'Je te le redemande demain', o.corps, o.appliquer, o.annuler, 'Réponse enregistrée')
  }
  const repondreChantierDirect = (ch: Chantier, oui: 'oui' | 'non' | 'plus-tard') => {
    const o = pourChantier(ch, oui)
    traiter(ch.id, false, () => ecrire(o.corps, o.appliquer, o.annuler, 'Réponse enregistrée'))
  }

  /* true = Garder, false = Jeter, 'plus-tard' = la carte revient demain (statut inchangé). */
  const pourIdee = (idee: Idee, choixIdee: boolean | 'plus-tard') => {
    const rep = choixIdee === true ? 'oui' : choixIdee === false ? 'non' : 'plus-tard'
    return {
      rep,
      corps: { action: 'idee', id: idee.id, choix: rep },
      appliquer: (x: Donnees): Donnees => ({
        ...x,
        idees: x.idees.map((y) => (y.id === idee.id ? { ...y, reponse: rep, repondu_le: maintenant(), statut: rep === 'oui' ? 'en essai' : rep === 'non' ? 'refusé' : y.statut } : y)),
      }),
      annuler: (x: Donnees): Donnees => ({ ...x, idees: x.idees.map((y) => (y.id === idee.id ? idee : y)) }),
      merci: rep === 'oui' ? 'Noté : on garde' : rep === 'non' ? 'Noté : on jette' : 'Noté : je te le redemande demain',
    }
  }
  const trancherIdee = (idee: Idee, c: boolean | 'plus-tard') => {
    const o = pourIdee(idee, c)
    traiter(idee.id, false, () => ecrire(o.corps, o.appliquer, o.annuler, o.merci))
  }
  const trancherIdeeCarte = (idee: Idee, c: boolean | 'plus-tard') => {
    const o = pourIdee(idee, c)
    differer(idee.id, o.rep === 'oui' ? 'Gardée' : o.rep === 'non' ? 'Jetée' : 'Je te le redemande demain', o.corps, o.appliquer, o.annuler, o.merci)
  }

  const statutOpp = (o: Opportunite, statut: string) =>
    traiter(o.id, false, () =>
      ecrire(
        { action: 'opp_statut', id: o.id, statut },
        (x) => ({ ...x, opportunites: x.opportunites.map((y) => (y.id === o.id ? { ...y, statut } : y)) }),
        (x) => ({ ...x, opportunites: x.opportunites.map((y) => (y.id === o.id ? o : y)) }),
        'Statut enregistré',
      ),
    )
  const ajouterOpp = async (o: { quoi: string; montant: string; action: string; quand: string }) => {
    const neuve: Opportunite = { id: 'tmp-' + Date.now(), date: new Date().toISOString().slice(0, 10), statut: 'en cours', origine: 'téléphone', ...o }
    const r = await ecrire(
      { action: 'opp_ajout', quoi: o.quoi, montant: o.montant, etape: o.action, quand: o.quand },
      (x) => ({ ...x, opportunites: [neuve, ...x.opportunites] }),
      (x) => ({ ...x, opportunites: x.opportunites.filter((y) => y.id !== neuve.id) }),
      'Opportunité ajoutée',
    )
    // Relecture : l'opportunité prend son vrai identifiant, sinon « Gagné » juste après échouerait.
    if (r && !demo && !r.enFile) charger()
    return !!r
  }

  /* « Dire un truc à Claude » : le texte reste dans la case (et dans le téléphone) tant que l'envoi n'a pas réussi. */
  const changerBrouillon = (t: string) => {
    setBrouillon(t)
    setErreurMessage('')
    if (!t.trim()) idMessage.current = '' // case vidée = nouveau message, sinon le script le prendrait pour un doublon
    if (!idMessage.current) idMessage.current = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
    try { localStorage.setItem(BROUILLON, JSON.stringify({ texte: t, id: idMessage.current })) } catch {}
  }
  const envoyerMessage = async () => {
    const texte = brouillon.trim()
    if (texte.length < 2 || messageEnCours.current) return
    messageEnCours.current = true
    setEnvoi(true)
    setErreurMessage('')
    try {
      const r = await appeler({ action: 'message', id: idMessage.current, texte })
      if (!r.ok) throw new Error(r.error)
      setBrouillon('')
      idMessage.current = ''
      try { localStorage.removeItem(BROUILLON) } catch {}
      setMessageOuvert(false)
      dire(r.enFile ? 'Message gardé sur ton téléphone, il partira au retour du réseau' : demo ? 'Envoyé (démonstration, rien d’envoyé)' : 'Envoyé à Claude')
    } catch {
      setErreurMessage('Pas envoyé. Ton texte est gardé, réessaie dans un instant.')
    } finally {
      messageEnCours.current = false
      setEnvoi(false)
    }
  }

  /* ------------------------------------------------------------ navigation */

  const sous: SousVue = (SOUS_VUES as string[]).includes(route.detail ?? '') ? (route.detail as SousVue) : 'questions'
  const finRecherche = () => {
    setRecherche('')
    setChampOuvert(false)
  }
  const choisirOnglet = (o: Onglet) => {
    finRecherche()
    if (o === route.onglet && !route.detail) window.scrollTo({ top: 0, behavior: 'smooth' })
    else route.aller(o)
  }
  const allerSous = (s: SousVue) => route.aller('decider', s === 'questions' ? null : s, true)
  /* Aller voir une carte ou une question, d'où qu'on vienne (robot, fiche chantier, recherche). */
  const voirCarte = (id: string) => {
    finRecherche()
    const dec = d?.decisions.find((x) => x.id === id)
    let vers: SousVue = 'questions'
    if (dec) {
      if (aRepondu(dec)) vers = 'repondu'
      else {
        const a = agentDecision(dec)
        if (a) {
          vers = 'agents'
          setOuverts((o) => (o.includes(a) ? o : [...o, a]))
        }
      }
    }
    route.aller('decider', vers === 'questions' ? null : vers)
    window.setTimeout(() => {
      const el = document.getElementById(`carte-${id}`)
      if (!el) return
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
      setMarque(`carte-${id}`)
      window.setTimeout(() => setMarque(''), 2200)
    }, 180)
  }
  const neuf = useMemo(() => (vu && d ? changements(vu.empreinte, d, vu.ici) : []), [vu, d])
  const allerChangement = (c: Changement) => {
    if (c.type === 'etude') route.aller('etudes', c.id)
    else if (c.type === 'chantier') route.aller('chantiers', c.id)
    else voirCarte(c.id)
  }
  const marquerVu = () => {
    if (d) sauverVu({ le: parisIso(new Date()), empreinte: empreinteDe(d), ici: [] })
  }
  const allerJournal = () => {
    finRecherche()
    route.aller('journal')
  }

  /* ------------------------------------------------------------ affichage */

  const dernier = enAttente[enAttente.length - 1]
  const annulerDernier = () => dernier && attente.current.get(dernier.id)?.annuler()
  const cherche = recherche.trim().length >= 2

  let compteurs: Compteurs = {}
  if (d) {
    const k = calculerDecider(d, sortantes)
    const lignes = lignesChantiers(d)
    compteurs = {
      decider: { n: k.restantes + k.chezAgents, alerte: k.grave },
      chantiers: { n: lignes.filter((c) => c.etat === 'attend-go' || c.etat === 'bloque').length, alerte: true },
      etudes: { n: etudesDe(d).length },
    }
  }

  let contenu: React.ReactNode
  if (!d) {
    contenu =
      etat === 'charge' ? (
        <>
          <p className="mb-4 flex items-center gap-3 text-[24px] font-extrabold leading-tight" role="status">
            <RefreshCw size={24} className="shrink-0 animate-spin motion-reduce:animate-none" aria-hidden /> Je regarde ce qui t’attend…
          </p>
          {lent && <p className="mb-4 text-[16px]" style={{ color: 'var(--ink-2)' }}>Google met du temps à répondre, j’attends encore.</p>}
          <div className="flex flex-col gap-3" aria-hidden>
            <div className={`${carte} h-[190px] animate-pulse motion-reduce:animate-none`} />
            <div className={`${carte} h-[190px] animate-pulse motion-reduce:animate-none`} />
          </div>
        </>
      ) : (
        <div className={carte}><Panne etat={etat} /></div>
      )
  } else if (cherche) {
    contenu = (
      <Resultats
        q={recherche}
        d={d}
        journal={journal}
        onDecision={voirCarte}
        onSous={(s) => { finRecherche(); route.aller('decider', s === 'questions' ? null : s) }}
        onChantier={(id) => { finRecherche(); route.aller('chantiers', id) }}
        onEtude={(id) => { finRecherche(); route.aller('etudes', id) }}
        onChargerJournal={allerJournal}
      />
    )
  } else if (route.onglet === 'decider') {
    contenu = (
      <Decider
        d={d}
        etat={horsLigne && etat === 'reseau' ? 'ok' : etat}
        demo={demo}
        neuf={neuf}
        vuLe={vu?.le ?? ''}
        onAllerChangement={allerChangement}
        onVu={marquerVu}
        sous={sous}
        onSous={allerSous}
        sortantes={sortantes}
        marque={marque}
        ouverts={ouverts}
        onBascule={(c) => setOuverts((o) => (o.includes(c) ? o.filter((x) => x !== c) : [...o, c]))}
        onRepondre={repondre}
        onRepondreChange={(dec, l) => repondreDirect(dec, l)}
        onLibre={repondreLibre}
        onChantier={repondreChantier}
        onChantierChange={repondreChantierDirect}
        onIdee={trancherIdee}
        onIdeeCartes={trancherIdeeCarte}
        onStatutOpp={statutOpp}
        onAjouterOpp={ajouterOpp}
        onVoir={voirCarte}
      />
    )
  } else if (route.onglet === 'chantiers') {
    contenu = <Chantiers d={d} detail={route.detail} onOuvrir={(id) => route.aller('chantiers', id)} onRetour={route.retour} onVoir={voirCarte} />
  } else if (route.onglet === 'etudes') {
    contenu = <Etudes d={d} detail={route.detail} onOuvrir={(id) => route.aller('etudes', id)} onRetour={route.retour} />
  } else {
    contenu = <Journal j={journal} client={clientJournal} onClient={setClientJournal} />
  }

  return (
    <div className="min-h-dvh lg:flex" style={{ backgroundColor: 'var(--surface-3)', color: 'var(--ink)' }}>
      <BarreOnglets onglet={route.onglet} onChoisir={choisirOnglet} compteurs={compteurs} demo={demo} onMessage={() => setMessageOuvert(true)} brouillon={brouillon.trim().length > 0} />
      <div className="min-w-0 flex-1">
        <EnTete
          recherche={recherche}
          onRecherche={setRecherche}
          champOuvert={champOuvert}
          onChamp={setChampOuvert}
          onActualiser={charger}
          charge={etat === 'charge'}
          lent={lent}
          demo={demo}
        />
        <main className="mx-auto max-w-[640px] px-4 pt-3 lg:mx-0 lg:max-w-none lg:px-8 lg:pt-2" style={{ paddingBottom: 'calc(170px + env(safe-area-inset-bottom))' }}>
          <HorsLigne horsLigne={horsLigne} donneesLe={donneesLe} file={file} onEnvoyer={() => void vider().then((n) => { if (n > 0) { dire(n > 1 ? `${n} envois partis` : 'Envoi parti'); void charger() } })} />
          <div key={cherche ? 'recherche' : route.onglet} className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200">
            {contenu}
          </div>
          {!demo && !cherche && route.onglet === 'decider' && <Notifications cle={cle} />}
          {d?.maj && (
            <p className="mt-8 text-center text-[13px] lg:text-left" style={{ color: 'var(--ink-2)', opacity: 0.75 }}>
              Synchro du PC : {dateCourte(d.maj)}
            </p>
          )}
        </main>
      </div>

      <Bandeau texte={dernier ? dernier.libelle : toast} onAnnuler={dernier ? annulerDernier : undefined} duree={DELAI_ANNULER} key={dernier?.id ?? 'toast'} />
      {messageOuvert && (
        <EcranMessage texte={brouillon} onChange={changerBrouillon} onEnvoyer={envoyerMessage} onFermer={() => setMessageOuvert(false)} envoi={envoi} erreur={erreurMessage} />
      )}
    </div>
  )
}
