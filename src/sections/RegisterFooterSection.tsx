import { ArrowRight, ExternalLink, Phone } from 'lucide-react'
import { SECTIONS, type SectionId } from '../config/sections'
import { CONTACTS, EVENT_META } from '../data/hacktrix'

interface RegisterFooterSectionProps {
  onNavigate: (id: SectionId) => void
}

export function RegisterFooterSection({ onNavigate }: RegisterFooterSectionProps) {
  const quickLinks = SECTIONS.filter((s) => s.showInNav)

  return (
    <div className="relative px-6 py-10 sm:px-10 sm:py-12">
      {/* Register Panel */}
      <div className="rounded-3xl border border-[#fc7a04]/35 bg-gradient-to-br from-[#fc7a04]/14 via-[#10111d]/90 to-[#770a13]/22 p-6 sm:p-8">
        <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#ff9d42] uppercase">
          08 · Final Stop
        </p>
        <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          Register
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Phase 1', value: 'Free, on Unstop' },
            { label: 'Deadline', value: EVENT_META.deadlineShort },
            { label: 'Phase 2', value: EVENT_META.phase2FeeNote },
            { label: 'Team size', value: '3–4 members' },
            { label: 'Dates', value: EVENT_META.datesShort },
            { label: 'Venue', value: "SPEC" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-[#07070a]/55 px-3 py-2.5"
            >
              <p className="font-mono-tech text-[10px] tracking-wider text-white/45 uppercase">
                {item.label}
              </p>
              <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-sm text-white/75">
          Selected on Unstop? Complete Phase 2 here. New teams can register for Phase 1
          on Unstop.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={EVENT_META.shortlistedRegisterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#fc7a04] px-5 py-3 text-sm font-semibold text-[#07070a] transition hover:bg-[#ff9d42]"
          >
            Shortlisted team registration
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={EVENT_META.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-pill inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-white/90 transition hover:border-[#fc7a04]/50 hover:text-white"
          >
            Register on Unstop / hacktrix.tech
            <ExternalLink className="h-4 w-4 text-[#fc7a04]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Contact & Organizers */}
      <div className="mt-8 border-t border-white/10 pt-8">
        <p className="font-mono-tech text-[11px] tracking-[0.22em] text-white/50 uppercase">
          Contact · Organised by Clustrix
        </p>
        <p className="mt-1 text-sm text-white/75">
          CSE (Data Science), St. Peter&apos;s Engineering College (UGC – Autonomous) · In
          collaboration with Salesforce · Deadline {EVENT_META.deadlineShort}
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <h3 className="font-mono-tech text-[11px] tracking-wider text-[#ff9d42] uppercase">
              Faculty Coordinators
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {CONTACTS.faculty.map((f) => (
                <li key={f.name}>
                  <p className="font-semibold text-white">{f.name}</p>
                  <p className="text-xs text-white/50">{f.role}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <h3 className="font-mono-tech text-[11px] tracking-wider text-[#ff9d42] uppercase">
              Student Coordinators
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {CONTACTS.students.map((s) => (
                <li key={s.name}>
                  <p className="font-semibold text-white">{s.name}</p>
                  <a
                    href={s.tel}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-white/65 transition hover:text-[#ff9d42]"
                  >
                    <Phone className="h-3 w-3 text-[#fc7a04]" aria-hidden="true" />
                    {s.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <h3 className="font-mono-tech text-[11px] tracking-wider text-[#ff9d42] uppercase">
              Leadership
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm">
              {CONTACTS.leadership.map((l) => (
                <li key={l.role} className="flex flex-col">
                  <span className="text-[10px] font-mono-tech text-white/45 uppercase">
                    {l.role}
                  </span>
                  <span className="font-semibold text-white">{l.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Logos, Quick Links & Copyright */}
      <footer className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="logo-plate-light flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1">
            <img
              src="/assets/clustrix-logo.png"
              alt="Clustrix logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="logo-plate-light flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl p-1">
            <img
              src="/assets/spec-logo.jpg"
              alt="St. Peter's Engineering College logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="text-xs text-white/55">
            <p className="font-display font-semibold text-white">
              HACKTRIX 2K27
            </p>
            <p>12–13 Feb 2027 · SPEC, Maisammaguda</p>
          </div>
        </div>

        <nav aria-label="Footer quick links" className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-white/60">
          {quickLinks.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => onNavigate(q.id)}
              className="transition hover:text-[#ff9d42]"
            >
              {q.label}
            </button>
          ))}
        </nav>
      </footer>

      <p className="mt-5 text-center font-mono-tech text-[10px] text-white/40 sm:text-left">
        © 2027 HACKTRIX 2K27 · Clustrix × Onyx Edutech · St. Peter&apos;s Engineering College.
      </p>
    </div>
  )
}
