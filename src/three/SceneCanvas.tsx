import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { BRAND_COLORS, MOTION_CONFIG } from '../config/theme'
import { ParticleField } from './ParticleField'

interface SceneCanvasProps {
  webglSupported: boolean
  isMobile: boolean
  reducedMotion: boolean
  scrollProgressRef: React.MutableRefObject<number>
}

export function SceneCanvas({
  webglSupported,
  isMobile,
  reducedMotion,
  scrollProgressRef,
}: SceneCanvasProps) {
  const [contextLost, setContextLost] = useState(false)

  if (!webglSupported || contextLost) {
    return (
      <div
        aria-hidden="true"
        className="static-void-bg pointer-events-none fixed inset-0 z-0"
      />
    )
  }

  const preset = isMobile ? MOTION_CONFIG.mobile : MOTION_CONFIG.desktop

  return (
    <div
      aria-hidden="true"
      className="static-void-bg pointer-events-none fixed inset-0 z-0 [&_*]:pointer-events-none!"
    >
      <Canvas
        dpr={preset.pixelRatio}
        camera={{ position: [0, 0, 12], fov: isMobile ? 62 : 54, near: 0.1, far: 150 }}
        style={{ pointerEvents: 'none' }}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: isMobile ? 'low-power' : 'high-performance',
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement
          dom.style.pointerEvents = 'none'
          dom.addEventListener(
            'webglcontextlost',
            (e) => {
              e.preventDefault()
              setContextLost(true)
            },
            false,
          )
        }}
      >
        <fog attach="fog" args={[BRAND_COLORS.void, 18, 78]} />
        <ambientLight intensity={0.4} />
        <ParticleField
          count={preset.particleCount}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  )
}
