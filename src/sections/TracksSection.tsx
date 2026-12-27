import { useState } from 'react'
import { ArrowRight, ExternalLink, X } from 'lucide-react'
import { EVENT_META, TRACKS, type TrackItem } from '../data/hacktrix'
import { TrackShowcase3D } from '../three/TrackShowcase3D'

interface TracksSectionProps {
  webglSupported: boolean
  reducedMotion: boolean
}

export function TracksSection({ webglSupported, reducedMotion }: TracksSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [detailTrack, setDetailTrack] = useState<TrackItem | null>(null)

  const activeTrack = TRACKS[activeIndex]

  return (
    <div className="relative px-6 py-9 sm:px-10 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono-tech text-[11px] tracking-[0.22em] text-[#b8212f] uppercase">
            03 · 04 / 04 · SCROLL OR PICK A TRACK
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Tracks
          </h2>
        </div>
        <span className="glass-pill rounded-full px-3 py-1 font-mono-tech text-[10px] tracking-wider text-white/70 uppercase">
          {String(activeIndex + 1).padStart(2, '0')} / 04 · {activeTrack.title}
        </span>
      </div>

      {/* Live 3D horizontal track object stage (Agent Network, Medical Cross, Shield, Open Cube) */}
      <div className="mt-6">
        <TrackShowcase3D
          activeTrackIndex={activeIndex}
          webglSupported={webglSupported}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* 4 selectable horizontal track cards */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TRACKS.map((track, idx) => {
          const isSelected = idx === activeIndex
          return (
            <div
              key={track.id}
              onClick={() => setActiveIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActiveIndex(idx)
                }
              }}
              className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition ${
                isSelected
                  ? 'border-[#fc7a04]/70 bg-[#fc7a04]/10 shadow-[0_0_24px_-8px_rgba(252,122,4,0.4)]'
                  : 'border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]'
              }`}
            >
              <div>
                <p
                  className="font-mono-tech text-[10px] tracking-wider uppercase"
                  style={{ color: isSelected ? '#ff9d42' : track.accentHex }}
                >
                  {track.number} / {track.label}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-white">
                  {track.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/65">
                  {track.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setActiveIndex(idx)
                  setDetailTrack(track)
                }}
                className="mt-4 inline-flex items-center gap-1 font-mono-tech text-[11px] font-medium text-[#ff9d42] transition group-hover:translate-x-0.5"
              >
                View details
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>

      {/* Track detail modal popup */}
      {detailTrack && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${detailTrack.title} track details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setDetailTrack(null)}
        >
          <div
            className="glass-panel relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailTrack(null)}
              aria-label="Close track details"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono-tech text-[11px] tracking-[0.2em] text-[#ff9d42] uppercase">
              {detailTrack.number} · {detailTrack.label}
            </p>
            <h3 className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
              {detailTrack.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              {detailTrack.description}
            </p>

            <h4 className="mt-6 font-mono-tech text-[11px] tracking-wider text-white/50 uppercase">
              Suggested Focus Areas
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-white/80">
              {detailTrack.focusAreas.map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#fc7a04]" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 font-mono-tech text-[11px] tracking-wider text-white/50 uppercase">
              Suggested Tech Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {detailTrack.techStack.map((tech) => (
                <span
                  key={tech}
                  className="glass-pill rounded-full px-3 py-1 font-mono-tech text-xs text-white/85"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={EVENT_META.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#fc7a04] px-5 py-2.5 text-sm font-semibold text-[#07070a] transition hover:bg-[#ff9d42]"
              >
                Register for this Track
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setDetailTrack(null)}
                className="glass-pill rounded-xl px-4 py-2.5 text-sm text-white/80 hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
