import { Sparkles } from 'lucide-react'
import { SPONSORS } from '../data/hacktrix'

export function SponsorsSection() {
  const lead = SPONSORS[0]
  const associates = SPONSORS.slice(1)

  return (
    <div className="relative px-6 py-9 sm:px-10 sm:py-12">
      <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#9aa0a6] uppercase">
        06 · Collaborators &amp; Industry Support
      </p>
      <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
        Sponsors
      </h2>
      <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">
        Backed by industry leaders supporting Hacktrix 2K27 student builders.
      </p>

      {/* Lead Sponsor Highlight */}
      <div className="mt-6 rounded-2xl border border-[#fc7a04]/35 bg-gradient-to-br from-[#fc7a04]/10 via-[#10121e]/80 to-[#0c0e31]/55 p-6 sm:p-8">
        <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#ff9d42] uppercase">
          {lead.role}
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-3xl font-bold tracking-tight text-white lowercase sm:text-4xl">
              {lead.name}
            </h3>
            <p className="mt-2 text-sm text-white/75">{lead.description}</p>
          </div>
          <span className="glass-pill inline-flex items-center gap-1.5 rounded-full border-[#fc7a04]/40 px-4 py-2 font-mono-tech text-xs text-[#ff9d42]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Lead Collaborator
          </span>
        </div>
      </div>

      {/* Associate Partner slots */}
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {associates.map((slot) => (
          <div
            key={slot.slot}
            className="rounded-2xl border border-dashed border-white/15 bg-white/[0.025] p-5 text-center"
          >
            <p className="font-mono-tech text-[10px] tracking-wider text-white/45 uppercase">
              {slot.slot}
            </p>
            <p className="mt-2 font-display text-base font-bold text-white/85">
              {slot.name}
            </p>
            <p className="mt-1 text-xs text-[#ff9d42]/80">{slot.description}</p>
          </div>
        ))}
      </div>

      <p className="mt-5 text-center font-mono-tech text-[11px] text-white/50">
        Also in official prize pool collaboration with <span className="text-white/85">Onyx Edutech</span>
      </p>
    </div>
  )
}
