import { useState } from 'react'
import { Award, Briefcase, GraduationCap, Trophy } from 'lucide-react'
import { EVENT_META, PERKS } from '../data/hacktrix'
import { PrizePodium3D } from '../three/PrizePodium3D'

interface PrizesSectionProps {
  webglSupported: boolean
  reducedMotion: boolean
}

const PERK_ICONS = [Trophy, Award, GraduationCap, Briefcase]

export function PrizesSection({ webglSupported, reducedMotion }: PrizesSectionProps) {
  const [selectedPerk, setSelectedPerk] = useState(3) // Defaults to Internship opportunities highlight

  return (
    <div className="relative px-6 py-9 sm:px-10 sm:py-12">
      <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#fc7a04] uppercase">
        04 · TOTAL PRIZE POOL · IN COLLABORATION WITH {EVENT_META.secondaryPartner}
      </p>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
        <h2 className="text-4xl font-bold text-white sm:text-5xl">
          {EVENT_META.prizePool}
        </h2>
        <div className="flex flex-wrap gap-2">
          {['Cash Awards', 'Certificates', 'Internships'].map((tag) => (
            <span
              key={tag}
              className="glass-pill rounded-full px-3 py-1 font-mono-tech text-[11px] text-[#ff9d42]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
        Awarded across main round champions, track honours, and standout builds at St.
        Peter&apos;s Engineering College.
      </p>

      {/* 3D Podium */}
      <div className="mt-6">
        <PrizePodium3D webglSupported={webglSupported} reducedMotion={reducedMotion} />
      </div>

      {/* Interactive "What you get" 04 / 04 selector */}
      <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-xl font-bold text-white">What you get</h3>
            <p className="mt-0.5 text-xs text-white/55">Scroll or select any perk</p>
          </div>
          <span className="font-mono-tech text-xs text-[#ff9d42]">
            {String(selectedPerk + 1).padStart(2, '0')} / 04
          </span>
        </div>

        <p className="mt-4 rounded-xl border border-[#fc7a04]/30 bg-[#fc7a04]/8 px-4 py-3 text-sm font-medium text-white/90">
          {PERKS[selectedPerk].detail}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map((perk, idx) => {
            const Icon = PERK_ICONS[idx]
            const active = idx === selectedPerk
            return (
              <button
                key={perk.index}
                type="button"
                onClick={() => setSelectedPerk(idx)}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left transition ${
                  active
                    ? 'border-[#fc7a04]/70 bg-[#fc7a04]/15 text-white'
                    : 'border-white/10 bg-white/[0.025] text-white/70 hover:border-white/25 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${active ? 'text-[#fc7a04]' : 'text-white/50'}`}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold sm:text-sm">
                  <span className="font-mono-tech mr-1.5 text-[10px] text-[#ff9d42]">
                    {perk.index}
                  </span>
                  {perk.title}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
