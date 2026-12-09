'use client'

import { CloudUpload, WifiOff } from 'lucide-react'
import type { EnvoiEnFile } from '@/lib/espace-logique'
import { resumeFile } from '@/lib/espace-logique'
import { touche } from './commun'

/* Bandeau discret en haut de page : « Hors ligne, données de 14 h 32 » et le compteur des envois qui attendent le réseau. */

const heure = (iso: string) => {
  const m = /T(\d{2}):(\d{2})/.exec(iso || '')
  return m ? `${m[1]} h ${m[2]}` : ''
}

export function HorsLigne({
  horsLigne, donneesLe, file, onEnvoyer,
}: { horsLigne: boolean; donneesLe: string; file: EnvoiEnFile[]; onEnvoyer: () => void }) {
  if (!horsLigne && !file.length) return null
  const quand = heure(donneesLe)
  return (
    <div role="status" className="mb-3 flex flex-col gap-1 rounded-[20px] bg-white px-4 py-3 text-[15px] shadow-[var(--ombre-carte)]" style={{ color: 'var(--ink)' }}>
      {horsLigne && (
        <p className="flex items-center gap-2 font-bold">
          <WifiOff size={18} aria-hidden style={{ color: 'var(--ink-2)' }} className="shrink-0" />
          <span>Hors ligne{quand ? `, données de ${quand}` : ''}</span>
        </p>
      )}
      {file.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="flex items-center gap-2" style={{ color: '#9A5B00' }}>
            <CloudUpload size={18} aria-hidden className="shrink-0" />
            <span className="font-bold" data-testid="file-envoi">{resumeFile(file)}</span>
          </span>
          {!horsLigne && (
            <button type="button" onClick={onEnvoyer} className={`${touche} min-h-[44px] rounded-full px-4 text-[15px] font-extrabold`} style={{ backgroundColor: 'var(--g-100)', color: 'var(--brand)' }}>
              Envoyer maintenant
            </button>
          )}
        </p>
      )}
    </div>
  )
}
