import { useEffect, useState } from 'react'
import { ArrowDown, Calendar, ExternalLink, MapPin, Trophy, Users, Clock } from 'lucide-react'
import { EVENT_META, HERO_STATS } from '../data/hacktrix'

interface HeroSectionProps {
  onExploreTracks: () => void
  reducedMotion: boolean
}

function getCountdown(targetISO: string) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now())
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { days, hours, minutes, seconds }
}

export function HeroSection({ onExploreTracks, reducedMotion }: HeroSectionProps) {
  const [countdown, setCountdown] = useState(() => getCountdown(EVENT_META.countdownTargetISO))
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown(EVENT_META.countdownTargetISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 16, ry: x * 18 })
  }

  return (
    <div className="relative px-6 py-10 sm:px-10 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-64 w-96 -translate-x-1/2 rounded-full bg-[#fc7a04]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 bottom-0 h-56 w-56 rounded-full bg-[#770a13]/28 blur-3xl"
      />

      <div className="relative grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="font-mono-tech text-[11px] font-medium tracking-[0.22em] text-[#ff9d42] uppercase">
            {EVENT_META.presentedBy}
          </p>
          <p className="mt-2 inline-flex flex-wrap items-center gap-2 text-xs font-medium text-white/75 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#fc7a04]" aria-hidden="true" />
              {EVENT_META.datesShort}
            </span>
            <span className="text-white/30">·</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#fc7a04]" aria-hidden="true" />
              {EVENT_META.venueShort}
            </span>
          </p>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl">
            HACKTRIX <span className="text-[#fc7a04]">2K27</span>
          </h1>
          <p className="mt-2 font-display text-lg font-medium text-white/90 sm:text-2xl">
            {EVENT_META.subtitle}
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#ff9d42] sm:text-base">
            {EVENT_META.collaboration}
          </p>

          {/* Compact core chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white/85">
              <Clock className="h-3.5 w-3.5 text-[#fc7a04]" aria-hidden="true" />
              {EVENT_META.duration}
            </span>
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white/85">
              <Trophy className="h-3.5 w-3.5 text-[#fc7a04]" aria-hidden="true" />
              {EVENT_META.prizePool} Prize Pool
            </span>
            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-white/85">
              <Users className="h-3.5 w-3.5 text-[#fc7a04]" aria-hidden="true" />
              {EVENT_META.teamSize}
            </span>
          </div>

          {/* Live countdown to 12 Feb 2027 08:00 AM IST */}
          <div className="mt-6 grid max-w-md grid-cols-4 gap-2 sm:gap-2.5">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2.5 text-center"
              >
                <div className="font-mono-tech text-xl font-bold text-white sm:text-2xl">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="mt-0.5 font-mono-tech text-[10px] tracking-wider text-white/50 uppercase">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={EVENT_META.registerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#fc7a04] px-5 py-3 text-sm font-semibold text-[#07070a] transition hover:bg-[#ff9d42] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc7a04]"
            >
              Register now
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onExploreTracks}
              className="glass-pill inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-white/90 transition hover:border-[#fc7a04]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fc7a04]"
            >
              Explore Tracks
              <ArrowDown className="h-4 w-4 text-[#fc7a04]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Floating glass Clustrix logo plane reacting smoothly to cursor */}
        <div
          className="flex flex-col items-center justify-center"
          style={{ perspective: '1000px' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <div
            className="relative flex aspect-square w-48 items-center justify-center overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-white/16 via-white/6 to-[#fc7a04]/10 p-5 shadow-[0_28px_70px_-15px_rgba(252,122,4,0.28)] transition-transform duration-200 ease-out sm:w-56"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(12px)`,
            }}
          >
            <div className="logo-plate-light flex h-full w-full items-center justify-center rounded-2xl p-3">
              <img
                src="/assets/clustrix-logo.png"
                alt="Clustrix logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
            />
          </div>
          <p className="mt-3 font-mono-tech text-[10px] tracking-[0.2em] text-white/50 uppercase">
            Move cursor to tilt
          </p>
        </div>
      </div>

      {/* Key summary strip */}
      <div className="relative mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4">
        {HERO_STATS.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-white/[0.03] px-3.5 py-3">
            <p className="font-mono-tech text-[10px] tracking-wider text-white/45 uppercase">
              {stat.label}
            </p>
            <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
