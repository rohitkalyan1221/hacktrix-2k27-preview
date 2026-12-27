import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { MOTION_CONFIG } from '../config/theme'
import { GuideMascot, type TrixMood } from './GuideMascot'

interface MascotCanvasProps {
  webglSupported: boolean
  isMobile: boolean
  reducedMotion: boolean
  scrollProgressRef: React.MutableRefObject<number>
  onMoodChange?: (mood: TrixMood) => void
}

export function MascotCanvas({
  webglSupported,
  isMobile,
  reducedMotion,
  scrollProgressRef,
  onMoodChange,
}: MascotCanvasProps) {
  const [contextLost, setContextLost] = useState(false)

  if (!webglSupported || contextLost) {
    return null
  }

  const preset = isMobile ? MOTION_CONFIG.mobile : MOTION_CONFIG.desktop

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 [&_*]:pointer-events-none!"
    >
      <Canvas
        dpr={preset.pixelRatio}
        camera={{ position: [0, 0, 8.2], fov: isMobile ? 48 : 42, near: 0.1, far: 40 }}
        style={{ pointerEvents: 'none' }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: isMobile ? 'low-power' : 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.domElement.style.pointerEvents = 'none'
          gl.domElement.addEventListener(
            'webglcontextlost',
            (e) => {
              e.preventDefault()
              setContextLost(true)
            },
            false,
          )
        }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[5, 7, 8]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-6, 4, -5]} intensity={1.4} color="#a9c2ff" />
        <pointLight position={[-5, 2, 5]} intensity={2.6} color="#fc7a04" distance={18} />
        <pointLight position={[4, -4, 3]} intensity={1.8} color="#b8212f" distance={16} />
        <GuideMascot
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          scrollProgressRef={scrollProgressRef}
          onMoodChange={onMoodChange}
        />
      </Canvas>
    </div>
  )
}
