import { SECTIONS, type SectionId } from '../config/sections'

interface StationRailProps {
  activeSectionId: SectionId
  onNavigate: (id: SectionId) => void
}

export function StationRail({ activeSectionId, onNavigate }: StationRailProps) {
  return (
    <aside
      aria-label="Station waypoints"
      className="glass-pill fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2 rounded-full px-3.5 py-2 sm:bottom-6 lg:flex"
    >
      {SECTIONS.map((s) => {
        const isActive = s.id === activeSectionId
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onNavigate(s.id)}
            aria-label={`Jump to ${s.label}`}
            aria-current={isActive ? 'step' : undefined}
            title={`${s.indexLabel} · ${s.label}`}
            className="group flex items-center gap-1.5 rounded-full py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc7a04]"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-1.5 w-6 bg-[#fc7a04] shadow-[0_0_12px_rgba(252,122,4,0.75)]'
                  : 'h-1.5 w-1.5 bg-white/30 group-hover:w-3 group-hover:bg-white/75'
              }`}
            />
            {isActive && (
              <span className="font-mono-tech pr-1 text-[10px] tracking-wider text-[#ff9d42] uppercase">
                {s.label}
              </span>
            )}
          </button>
        )
      })}
    </aside>
  )
}
