import { useState } from 'react'
import { ArrowUp, ExternalLink, Menu, X } from 'lucide-react'
import { SECTIONS, type SectionId } from '../config/sections'
import { REGISTRATION_URL } from '../config/theme'

interface NavbarProps {
  activeSectionId: SectionId
  onNavigate: (sectionId: SectionId) => void
  onBackToTop: () => void
  progressPct: number
}

const navSections = SECTIONS.filter((s) => s.showInNav)

export function Navbar({
  activeSectionId,
  onNavigate,
  onBackToTop,
  progressPct,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (id: SectionId) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
        <div className="glass-pill mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2 sm:px-4">
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="HACKTRIX 2K27 Home"
            className="flex items-center gap-2.5 rounded-xl pr-2 text-left transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc7a04]"
          >
            <span className="logo-plate-light flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg p-0.5">
              <img
                src="/assets/clustrix-logo.png"
                alt="Clustrix"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
              HACKTRIX <span className="text-[#fc7a04]">2K27</span>
            </span>
          </button>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navSections.map((item) => {
              const active = activeSectionId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc7a04] ${
                    active
                      ? 'bg-[#fc7a04]/18 text-[#ff9d42]'
                      : 'text-white/70 hover:bg-white/6 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl bg-[#fc7a04] px-3.5 py-2 text-xs font-semibold text-[#07070a] transition hover:bg-[#ff9d42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc7a04] sm:inline-flex"
            >
              Register now
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-white/85 transition hover:bg-white/10 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div className="mx-auto mt-1.5 max-w-5xl overflow-hidden rounded-full bg-white/8">
          <div
            className="h-[2px] origin-left bg-gradient-to-r from-[#770a13] via-[#fc7a04] to-[#ff9d42] transition-transform duration-75"
            style={{ transform: `scaleX(${Math.max(0.01, progressPct / 100)})` }}
          />
        </div>

        {mobileOpen && (
          <div className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden">
            <nav aria-label="Mobile" className="grid grid-cols-2 gap-1.5">
              {navSections.map((item) => {
                const active = activeSectionId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                      active
                        ? 'bg-[#fc7a04]/20 text-[#ff9d42]'
                        : 'text-white/80 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <span className="font-mono-tech mr-1.5 text-[10px] text-white/45">
                      {item.indexLabel}
                    </span>
                    {item.label}
                  </button>
                )
              })}
            </nav>
            <a
              href={REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#fc7a04] px-4 py-2.5 text-sm font-semibold text-[#07070a]"
            >
              Register now
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </header>

      <button
        type="button"
        onClick={onBackToTop}
        aria-label="Back to Top"
        className={`glass-pill fixed right-4 bottom-4 z-40 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium text-white/85 transition duration-300 hover:border-[#fc7a04]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc7a04] sm:right-6 sm:bottom-6 ${
          progressPct > 6
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-3.5 w-3.5 text-[#fc7a04]" aria-hidden="true" />
        Back to Top
      </button>
    </>
  )
}
