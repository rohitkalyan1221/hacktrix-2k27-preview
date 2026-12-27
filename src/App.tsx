import { useCallback, useEffect, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { StationRail } from './components/StationRail'
import { VerticalZoomCard } from './components/VerticalZoomCard'
import { SECTIONS, type SectionId } from './config/sections'
import { useMediaQuery } from './hooks/useMediaQuery'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useWebGLSupport } from './hooks/useWebGLSupport'
import { HeroSection } from './sections/HeroSection'
import { AboutSection } from './sections/AboutSection'
import { HowItWorksSection } from './sections/HowItWorksSection'
import { TracksSection } from './sections/TracksSection'
import { PrizesSection } from './sections/PrizesSection'
import { ScheduleSection } from './sections/ScheduleSection'
import { SponsorsSection } from './sections/SponsorsSection'
import { FaqSection } from './sections/FaqSection'
import { RegisterFooterSection } from './sections/RegisterFooterSection'
import { SceneCanvas } from './three/SceneCanvas'
import { MascotCanvas } from './three/MascotCanvas'
import type { TrixMood } from './three/GuideMascot'

export function App() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const reducedMotion = useReducedMotion()
  const webglSupported = useWebGLSupport()

  const [loaderDone, setLoaderDone] = useState(false)
  const [activeSectionId, setActiveSectionId] = useState<SectionId>('hero')
  const [progressPct, setProgressPct] = useState(0)
  const [trixMood, setTrixMood] = useState<TrixMood>('happy')

  const scrollProgressRef = useRef(0)
  const lastPctRef = useRef(-1)

  const activeSection =
    SECTIONS.find((s) => s.id === activeSectionId) ?? SECTIONS[0]

  // Track vertical scroll progress directly for 60fps R3F camera & TRIX mascot motion
  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      scrollProgressRef.current = p

      const pct = Math.round(p * 100)
      if (pct !== lastPctRef.current) {
        lastPctRef.current = pct
        setProgressPct(pct)
      }
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', updateScroll)
    return () => {
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', updateScroll)
    }
  }, [])

  // Highlight active section as user scrolls vertically through the page
  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    )
    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        let bestId: SectionId | null = null
        let bestRatio = 0
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio
            bestId = entry.target.id as SectionId
          }
        }
        if (bestId) setActiveSectionId(bestId)
      },
      { threshold: [0.15, 0.35, 0.55, 0.75], rootMargin: '-12% 0px -18% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleNavigate = useCallback(
    (id: SectionId) => {
      const el = document.getElementById(id)
      if (!el) return
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 82)
      window.scrollTo({
        top,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    },
    [reducedMotion],
  )

  const handleBackToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    })
  }, [reducedMotion])

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#07070a] text-white">
      {!loaderDone && (
        <Loader onComplete={handleLoaderComplete} reducedMotion={reducedMotion} />
      )}

      {/* Background R3F particle & spatial portal corridor */}
      <SceneCanvas
        webglSupported={webglSupported}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        scrollProgressRef={scrollProgressRef}
      />

      {/* Persistent glass header & Back to Top */}
      <Navbar
        activeSectionId={activeSectionId}
        onNavigate={handleNavigate}
        onBackToTop={handleBackToTop}
        progressPct={progressPct}
      />

      {/* Vertically stacked zoom-in station cards — scrolling down genuinely moves down to the next section */}
      <main className="relative z-10 flex flex-col pt-20 pb-28 sm:pt-24 sm:pb-32">
        <VerticalZoomCard
          id="hero"
          indexLabel="00"
          accentHex="#fc7a04"
          reducedMotion={reducedMotion}
          wide
        >
          <HeroSection
            onExploreTracks={() => handleNavigate('tracks')}
            reducedMotion={reducedMotion}
          />
        </VerticalZoomCard>

        <VerticalZoomCard
          id="about"
          indexLabel="01"
          accentHex="#ff9d42"
          reducedMotion={reducedMotion}
          wide
        >
          <AboutSection />
        </VerticalZoomCard>

        <VerticalZoomCard
          id="how-it-works"
          indexLabel="02"
          accentHex="#fc7a04"
          reducedMotion={reducedMotion}
          wide
        >
          <HowItWorksSection />
        </VerticalZoomCard>

        <VerticalZoomCard
          id="tracks"
          indexLabel="03"
          accentHex="#b8212f"
          reducedMotion={reducedMotion}
          wide
        >
          <TracksSection
            webglSupported={webglSupported}
            reducedMotion={reducedMotion}
          />
        </VerticalZoomCard>

        <VerticalZoomCard
          id="prizes"
          indexLabel="04"
          accentHex="#fc7a04"
          reducedMotion={reducedMotion}
          wide
        >
          <PrizesSection
            webglSupported={webglSupported}
            reducedMotion={reducedMotion}
          />
        </VerticalZoomCard>

        <VerticalZoomCard
          id="schedule"
          indexLabel="05"
          accentHex="#ff9d42"
          reducedMotion={reducedMotion}
          wide
        >
          <ScheduleSection />
        </VerticalZoomCard>

        <VerticalZoomCard
          id="sponsors"
          indexLabel="06"
          accentHex="#9aa0a6"
          reducedMotion={reducedMotion}
          wide
        >
          <SponsorsSection />
        </VerticalZoomCard>

        <VerticalZoomCard
          id="faq"
          indexLabel="07"
          accentHex="#b8212f"
          reducedMotion={reducedMotion}
          wide
        >
          <FaqSection />
        </VerticalZoomCard>

        <VerticalZoomCard
          id="register"
          indexLabel="08"
          accentHex="#fc7a04"
          reducedMotion={reducedMotion}
          wide
        >
          <RegisterFooterSection onNavigate={handleNavigate} />
        </VerticalZoomCard>
      </main>

      {/* Foreground 3D TRIX mascot following cursor with live expressions */}
      <MascotCanvas
        webglSupported={webglSupported}
        isMobile={isMobile}
        reducedMotion={reducedMotion}
        scrollProgressRef={scrollProgressRef}
        onMoodChange={setTrixMood}
      />

      {/* Compact centered bottom waypoint dock */}
      <StationRail
        activeSectionId={activeSectionId}
        onNavigate={handleNavigate}
      />

      {/* Bottom-left live TRIX guide caption (desktop) */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-4 left-4 z-40 hidden max-w-[300px] items-center gap-2 rounded-2xl border border-[#fc7a04]/35 bg-[#090a12]/92 px-3.5 py-2 text-[11px] leading-snug text-white/90 shadow-2xl backdrop-blur-md xl:flex sm:bottom-6 sm:left-6"
      >
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#fc7a04]" aria-hidden="true" />
        <span>
          <span className="font-mono-tech mr-1 font-semibold text-[#ff9d42]">
            TRIX · {trixMood.toUpperCase()}
          </span>
          — {activeSection.mascotGuideLine}
        </span>
      </div>
    </div>
  )
}

export default App
