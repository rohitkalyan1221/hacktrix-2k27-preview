import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface VerticalZoomCardProps {
  id: string
  indexLabel: string
  accentHex?: string
  reducedMotion: boolean
  children: React.ReactNode
  className?: string
  wide?: boolean
}

/**
 * Vertical flow station card:
 * Sections stack genuinely DOWN the page so scrolling down always moves down
 * past previous sections into the next one below. GSAP ScrollTrigger drives
 * a crisp 3D depth-zoom arrival (scale 0.84 -> 1.0, tilt upright) and gentle
 * recede (scale 1.0 -> 0.92, slight upward lift) as you scroll past.
 */
export function VerticalZoomCard({
  id,
  accentHex = '#fc7a04',
  reducedMotion,
  children,
  className = '',
  wide = false,
}: VerticalZoomCardProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const card = cardRef.current
    if (!section || !card) return

    if (reducedMotion) {
      gsap.set(card, { clearProps: 'transform,opacity,filter' })
      return
    }

    const ctx = gsap.context(() => {
      // Zoom IN smoothly from below into crisp focus as section enters viewport
      gsap.fromTo(
        card,
        { scale: 0.84, y: 54, rotateX: -7, opacity: 0.45 },
        {
          scale: 1,
          y: 0,
          rotateX: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 30%',
            scrub: 0.55,
          },
        },
      )

      // Gently zoom past/recede upward as you scroll DOWN to the next section below
      gsap.fromTo(
        card,
        { scale: 1, y: 0, rotateX: 0, opacity: 1 },
        {
          scale: 0.91,
          y: -36,
          rotateX: 5,
          opacity: 0.58,
          ease: 'power1.in',
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: 'bottom 58%',
            end: 'bottom 2%',
            scrub: 0.55,
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`stage-perspective relative z-10 flex w-full scroll-mt-24 justify-center px-4 py-10 sm:px-6 sm:py-14 lg:pr-44 lg:pl-8 ${className}`}
    >
      <div
        ref={cardRef}
        className={`stage-card relative w-full overflow-hidden rounded-[2rem] will-change-transform ${
          wide ? 'max-w-5xl' : 'max-w-4xl'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 rounded-tl-md border-t border-l opacity-70"
          style={{ borderColor: accentHex }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 rounded-tr-md border-t border-r opacity-70"
          style={{ borderColor: accentHex }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 rounded-bl-md border-b border-l opacity-70"
          style={{ borderColor: accentHex }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 bottom-3.5 h-4 w-4 rounded-br-md border-r border-b opacity-70"
          style={{ borderColor: accentHex }}
        />
        {children}
      </div>
    </section>
  )
}
