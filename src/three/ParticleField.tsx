import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { BRAND_COLORS } from '../config/theme'

interface ParticleFieldProps {
  count: number
  isMobile: boolean
  reducedMotion: boolean
  scrollProgressRef: React.MutableRefObject<number>
}

const TUNNEL_START_Z = 20
const TUNNEL_END_Z = -105
const TUNNEL_LENGTH = TUNNEL_START_Z - TUNNEL_END_Z

function seededRandom(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

export function ParticleField({
  count,
  isMobile,
  reducedMotion,
  scrollProgressRef,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const ringsRef = useRef<THREE.Group>(null)
  const portalsRef = useRef<THREE.Group>(null)
  const targetCameraZ = useRef(12)
  const smoothProgress = useRef(0)
  const prevProgress = useRef(0)
  const smoothVelocity = useRef(0)

  const { geometry, lineGeometry, portalFrameGeometry } = useMemo(() => {
    const rand = seededRandom(20270219)
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const orange = new THREE.Color(BRAND_COLORS.specOrange)
    const orangeSoft = new THREE.Color(BRAND_COLORS.specOrangeSoft)
    const maroon = new THREE.Color(BRAND_COLORS.specMaroonLifted)
    const silver = new THREE.Color('#cfd4dc')
    const navy = new THREE.Color('#3b4280')

    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2
      const radius = 2.6 + Math.pow(rand(), 0.72) * (isMobile ? 16 : 24)
      const z = TUNNEL_START_Z - rand() * TUNNEL_LENGTH

      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.75
      positions[i * 3 + 2] = z

      const pick = rand()
      const color =
        pick < 0.24
          ? orange
          : pick < 0.36
            ? orangeSoft
            : pick < 0.54
              ? maroon
              : pick < 0.68
                ? navy
                : silver

      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const railCount = isMobile ? 8 : 16
    const linePositions = new Float32Array(railCount * 2 * 3)
    for (let r = 0; r < railCount; r++) {
      const a = (r / railCount) * Math.PI * 2 + 0.12
      const rad = 10.5 + (r % 3) * 3.8
      const x = Math.cos(a) * rad
      const y = Math.sin(a) * rad * 0.68

      linePositions[r * 6] = x
      linePositions[r * 6 + 1] = y
      linePositions[r * 6 + 2] = TUNNEL_START_Z
      linePositions[r * 6 + 3] = x
      linePositions[r * 6 + 4] = y
      linePositions[r * 6 + 5] = TUNNEL_END_Z
    }
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3))

    // Wireframe rectangular card portal echoing the zoomed station cards
    const w = isMobile ? 5.2 : 9.4
    const h = isMobile ? 8.2 : 5.4
    const portalGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, 0.01))

    return { geometry: geo, lineGeometry: lineGeo, portalFrameGeometry: portalGeo }
  }, [count, isMobile])

  const depthRings = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      z: 3 - i * 12.6,
      scale: 1 + (i % 2) * 0.14,
      isAccent: i % 2 === 0,
    }))
  }, [])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const targetP = scrollProgressRef.current

    if (reducedMotion) {
      smoothProgress.current = targetP
      state.camera.position.set(0, 0, 12)
      return
    }

    smoothProgress.current += (targetP - smoothProgress.current) * Math.min(1, delta * 9)
    const vel = Math.abs(smoothProgress.current - prevProgress.current) / Math.max(0.008, delta)
    prevProgress.current = smoothProgress.current
    smoothVelocity.current = THREE.MathUtils.lerp(
      smoothVelocity.current,
      Math.min(1, vel * 1.4),
      Math.min(1, delta * 7),
    )

    targetCameraZ.current = 12 - smoothProgress.current * 90

    const pointerX = state.pointer.x * (isMobile ? 0.25 : 0.72)
    const pointerY = state.pointer.y * (isMobile ? 0.15 : 0.45)

    state.camera.position.z = targetCameraZ.current
    state.camera.position.x += (pointerX - state.camera.position.x) * Math.min(1, delta * 4)
    state.camera.position.y += (pointerY - state.camera.position.y) * Math.min(1, delta * 4)
    state.camera.lookAt(
      pointerX * 0.25,
      pointerY * 0.25,
      targetCameraZ.current - 18,
    )

    // Subtle dynamic FOV surge during fast card-to-card flight
    const baseFov = isMobile ? 62 : 54
    const cam = state.camera as THREE.PerspectiveCamera
    const targetFov = baseFov + smoothVelocity.current * (isMobile ? 3.5 : 6.5)
    if (Math.abs(cam.fov - targetFov) > 0.04) {
      cam.fov = THREE.MathUtils.lerp(cam.fov, targetFov, Math.min(1, delta * 8))
      cam.updateProjectionMatrix()
    }

    if (pointsRef.current) {
      pointsRef.current.rotation.z += delta * (0.016 + smoothVelocity.current * 0.08)
    }

    if (ringsRef.current) {
      ringsRef.current.rotation.z -= delta * (0.012 + smoothVelocity.current * 0.05)
    }
  })

  return (
    <group>
      <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
        <pointsMaterial
          size={isMobile ? 0.12 : 0.115}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.88}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments geometry={lineGeometry} frustumCulled={false}>
        <lineBasicMaterial
          color={BRAND_COLORS.specNavy}
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </lineSegments>

      {/* Rectangular station portals framing the card-zoom spatial corridor */}
      <group ref={portalsRef}>
        {depthRings.map((ring, idx) => (
          <lineSegments
            key={idx}
            geometry={portalFrameGeometry}
            position={[0, 0, ring.z]}
            rotation={[0, 0, idx % 2 === 0 ? 0.02 : -0.02]}
          >
            <lineBasicMaterial
              color={ring.isAccent ? BRAND_COLORS.specOrange : BRAND_COLORS.specMaroonLifted}
              transparent
              opacity={ring.isAccent ? 0.16 : 0.13}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </lineSegments>
        ))}
      </group>

      {/* Outer hexagonal ambient gates */}
      <group ref={ringsRef}>
        {depthRings.map((ring, idx) => (
          <mesh key={idx} position={[0, 0, ring.z - 5]} scale={ring.scale}>
            <ringGeometry args={[8.5, 8.55, 6]} />
            <meshBasicMaterial
              color={ring.isAccent ? BRAND_COLORS.specOrange : BRAND_COLORS.specMaroonLifted}
              transparent
              opacity={ring.isAccent ? 0.16 : 0.12}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
