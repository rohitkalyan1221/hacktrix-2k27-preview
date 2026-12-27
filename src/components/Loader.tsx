import { useEffect, useState } from 'react'

interface LoaderProps {
  onComplete: () => void
  reducedMotion: boolean
}

export function Loader({ onComplete, reducedMotion }: LoaderProps) {
  const [phase, setPhase] = useState<'loading' | 'leaving'>('loading')

  useEffect(() => {
    const holdMs = reducedMotion ? 250 : 950
    const fadeMs = reducedMotion ? 180 : 450

    const t1 = window.setTimeout(() => setPhase('leaving'), holdMs)
    const t2 = window.setTimeout(() => onComplete(), holdMs + fadeMs)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [onComplete, reducedMotion])

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07070a] transition-opacity duration-500 ${
        phase === 'leaving' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(252,122,4,0.22)_0%,rgba(119,10,19,0.12)_45%,transparent_72%)] blur-xl"
          />
          <div className="logo-plate-light relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl p-2 sm:h-28 sm:w-28">
            <img
              src="/assets/clustrix-logo.png"
              alt="Clustrix logo"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="font-display text-lg font-semibold tracking-tight text-white">
            HACKTRIX 2K27
          </p>
          <p className="font-mono-tech text-xs tracking-[0.2em] text-[#ff9d42] uppercase">
            Initializing Experience…
          </p>
        </div>

        <div className="h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full bg-gradient-to-r from-[#770a13] via-[#fc7a04] to-[#ff9d42] transition-all ease-out ${
              phase === 'leaving' ? 'w-full duration-300' : 'w-4/5 duration-700'
            }`}
          />
        </div>
      </div>
    </div>
  )
}
