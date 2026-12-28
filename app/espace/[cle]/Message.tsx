'use client'

import { CircleAlert, MessageCircle, X } from 'lucide-react'

export function EcranMessage({
  texte, onChange, onEnvoyer, onFermer, envoi, erreur,
}: { texte: string; onChange: (t: string) => void; onEnvoyer: () => void; onFermer: () => void; envoi: boolean; erreur: string }) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" style={{ backgroundColor: 'var(--surface-3)', paddingTop: 'env(safe-area-inset-top)' }} role="dialog" aria-modal="true" aria-label="Dire un truc à Claude">
      <div className="mx-auto max-w-[640px] px-4 pb-6">
        <div className="flex h-[68px] items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[20px] font-extrabold"><MessageCircle size={22} aria-hidden /> Dire un truc à Claude</p>
          <button type="button" onClick={onFermer} aria-label="Fermer, le texte est gardé" className="flex h-12 w-12 items-center justify-center rounded-full bg-white" style={{ boxShadow: 'var(--ombre-carte)' }}>
            <X size={22} aria-hidden />
          </button>
        </div>
        <textarea
          value={texte}
          onChange={(e) => onChange(e.target.value)}
          autoFocus
          maxLength={4000}
          placeholder="Écris ici, comme à un collègue."
          aria-label="Ton message pour Claude"
          className="block h-[34dvh] min-h-[160px] w-full resize-none rounded-[var(--radius)] border bg-white p-5 text-[18px] leading-snug"
          style={{ borderColor: 'var(--g-500)', color: 'var(--ink)' }}
        />
        {erreur && (
          <p className="mt-3 flex items-start gap-2 text-[16px] font-bold" style={{ color: 'var(--alerte)' }} role="alert">
            <CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden /> {erreur}
          </p>
        )}
        <button
          type="button"
          onClick={onEnvoyer}
          disabled={envoi || texte.trim().length < 2}
          className="btn-plein mt-4 !w-full justify-center !text-[1.1rem] min-h-[56px] disabled:opacity-50"
        >
          {envoi ? 'Envoi…' : 'Envoyer'}
        </button>
      </div>
    </div>
  )
}
