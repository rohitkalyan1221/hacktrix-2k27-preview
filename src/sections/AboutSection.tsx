import { ABOUT_FACTS } from '../data/hacktrix'

export function AboutSection() {
  return (
    <div className="relative px-6 py-9 sm:px-10 sm:py-12">
      <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#ff9d42] uppercase">
        01 · CLUSTRIX · ST. PETER&apos;S ENGINEERING COLLEGE
      </p>
      <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
        About Hacktrix
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
        Hacktrix is hosted by Clustrix, the CSE (Data Science) club of St. Peter&apos;s
        Engineering College. This is the first edition.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ABOUT_FACTS.map((fact) => (
          <div
            key={fact.label}
            className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3.5 transition hover:border-[#fc7a04]/40"
          >
            <p className="font-mono-tech text-[10px] tracking-wider text-white/45 uppercase">
              {fact.label}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white sm:text-[15px]">
              {fact.value}
            </p>
          </div>
        ))}
      </div>

      {/* Highlighted stats band */}
      <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-[#fc7a04]/25 bg-gradient-to-r from-[#fc7a04]/10 via-transparent to-[#770a13]/15 p-5 sm:grid-cols-4">
        {[
          { num: '₹60,000', sub: 'Prize Pool' },
          { num: '3–4', sub: 'Members / Team' },
          { num: '24', sub: 'Hours Non-Stop' },
          { num: '02 Feb', sub: 'Phase 1 Deadline' },
        ].map((s) => (
          <div key={s.sub} className="text-center">
            <div className="font-display text-2xl font-bold text-white sm:text-3xl">
              {s.num}
            </div>
            <div className="mt-0.5 font-mono-tech text-[10px] tracking-wider text-[#ff9d42] uppercase">
              {s.sub}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
