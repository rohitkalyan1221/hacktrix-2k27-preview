import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { BRAND_COLORS } from '../config/theme'

interface TrackObjectSceneProps {
  activeTrackIndex: number
  reducedMotion: boolean
}

function AgentNetworkMesh({ active }: { active: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const nodes = useMemo(
    () => [
      [0, 0, 0],
      [0.85, 0.55, 0.2],
      [-0.85, 0.55, -0.15],
      [0.75, -0.6, -0.25],
      [-0.75, -0.6, 0.25],
      [0, 0.95, -0.2],
      [0, -0.95, 0.15],
    ],
    [],
  )
  const edgeGeo = useMemo(() => {
    const pairs = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
      [1, 5], [2, 5], [1, 3], [2, 4], [3, 6], [4, 6],
    ]
    const verts: number[] = []
    for (const [a, b] of pairs) {
      verts.push(...nodes[a], ...nodes[b])
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3))
    return g
  }, [nodes])

  useFrame((_, rawDelta) => {
    if (!groupRef.current) return
    const d = Math.min(rawDelta, 0.05)
    groupRef.current.rotation.y += d * (active ? 0.65 : 0.2)
    groupRef.current.rotation.x = Math.sin(performance.now() * 0.0007) * 0.18
  })

  return (
    <group ref={groupRef}>
      <lineSegments geometry={edgeGeo}>
        <lineBasicMaterial color={BRAND_COLORS.specOrangeSoft} transparent opacity={0.75} />
      </lineSegments>
      {nodes.map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]}>
          <sphereGeometry args={[idx === 0 ? 0.24 : 0.13, 18, 18]} />
          <meshStandardMaterial
            color={idx === 0 ? BRAND_COLORS.specOrange : '#e5e9f0'}
            emissive={idx === 0 ? BRAND_COLORS.specOrange : BRAND_COLORS.specOrangeSoft}
            emissiveIntensity={idx === 0 ? 0.9 : 0.45}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  )
}

function MedicalCrossMesh({ active }: { active: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((_, rawDelta) => {
    if (!groupRef.current) return
    const d = Math.min(rawDelta, 0.05)
    groupRef.current.rotation.y += d * (active ? 0.7 : 0.2)
    groupRef.current.rotation.z = Math.sin(performance.now() * 0.001) * 0.08
  })
  return (
    <group ref={groupRef}>
      <mesh>
        <boxGeometry args={[0.56, 1.56, 0.34]} />
        <meshPhysicalMaterial
          color={BRAND_COLORS.specMaroonLifted}
          emissive={BRAND_COLORS.specMaroon}
          emissiveIntensity={0.45}
          metalness={0.45}
          roughness={0.2}
          clearcoat={1}
        />
      </mesh>
      <mesh>
        <boxGeometry args={[1.56, 0.56, 0.34]} />
        <meshPhysicalMaterial
          color={BRAND_COLORS.specMaroonLifted}
          emissive={BRAND_COLORS.specMaroon}
          emissiveIntensity={0.45}
          metalness={0.45}
          roughness={0.2}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 0, 0.2]}>
        <torusGeometry args={[0.98, 0.035, 10, 48]} />
        <meshBasicMaterial color="#e6ebf2" transparent opacity={0.55} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

function ShieldMesh({ active }: { active: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const shieldGeo = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0.92)
    s.lineTo(0.76, 0.62)
    s.quadraticCurveTo(0.78, -0.25, 0, -0.95)
    s.quadraticCurveTo(-0.78, -0.25, -0.76, 0.62)
    s.closePath()
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.2,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.07,
      bevelThickness: 0.07,
    })
    g.center()
    return g
  }, [])

  useFrame((_, rawDelta) => {
    if (!groupRef.current) return
    const d = Math.min(rawDelta, 0.05)
    groupRef.current.rotation.y += d * (active ? 0.68 : 0.2)
  })

  return (
    <group ref={groupRef}>
      <mesh geometry={shieldGeo}>
        <meshPhysicalMaterial
          color="#1e2238"
          metalness={0.82}
          roughness={0.18}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 0.06, 0.19]}>
        <octahedronGeometry args={[0.26, 0]} />
        <meshStandardMaterial
          color={BRAND_COLORS.specOrange}
          emissive={BRAND_COLORS.specOrange}
          emissiveIntensity={0.85}
          metalness={0.5}
          roughness={0.15}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.02, 0.025, 8, 36]} />
        <meshBasicMaterial color={BRAND_COLORS.specOrangeSoft} transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function OpenCubeMesh({ active }: { active: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1.22, 1.22, 1.22)), [])

  useFrame((_, rawDelta) => {
    const d = Math.min(rawDelta, 0.05)
    if (groupRef.current) {
      groupRef.current.rotation.y += d * (active ? 0.62 : 0.2)
      groupRef.current.rotation.x += d * 0.28
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= d * 1.1
      coreRef.current.rotation.z += d * 0.7
    }
  })

  return (
    <group ref={groupRef}>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#e5e9f0" />
      </lineSegments>
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color={BRAND_COLORS.specOrange}
          emissive={BRAND_COLORS.specOrange}
          emissiveIntensity={0.7}
          metalness={0.65}
          roughness={0.15}
        />
      </mesh>
    </group>
  )
}

function TrackObjectStage({ activeTrackIndex, reducedMotion }: TrackObjectSceneProps) {
  const slideGroupRef = useRef<THREE.Group>(null)
  const targetX = -activeTrackIndex * 4.4

  useFrame((_, rawDelta) => {
    if (!slideGroupRef.current) return
    if (reducedMotion) {
      slideGroupRef.current.position.x = targetX
      return
    }
    const d = Math.min(rawDelta, 0.05)
    slideGroupRef.current.position.x = THREE.MathUtils.lerp(
      slideGroupRef.current.position.x,
      targetX,
      Math.min(1, d * 7),
    )
  })

  return (
    <group ref={slideGroupRef}>
      <group position={[0, 0, 0]} scale={activeTrackIndex === 0 ? 1.08 : 0.62}>
        <AgentNetworkMesh active={activeTrackIndex === 0} />
      </group>
      <group position={[4.4, 0, 0]} scale={activeTrackIndex === 1 ? 1.02 : 0.62}>
        <MedicalCrossMesh active={activeTrackIndex === 1} />
      </group>
      <group position={[8.8, 0, 0]} scale={activeTrackIndex === 2 ? 1.04 : 0.62}>
        <ShieldMesh active={activeTrackIndex === 2} />
      </group>
      <group position={[13.2, 0, 0]} scale={activeTrackIndex === 3 ? 1.05 : 0.62}>
        <OpenCubeMesh active={activeTrackIndex === 3} />
      </group>
    </group>
  )
}

interface TrackShowcase3DProps {
  activeTrackIndex: number
  webglSupported: boolean
  reducedMotion: boolean
}

export function TrackShowcase3D({
  activeTrackIndex,
  webglSupported,
  reducedMotion,
}: TrackShowcase3DProps) {
  if (!webglSupported) return null

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090a11]/75 sm:h-64">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 4.6], fov: 44 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 6]} intensity={1.9} />
        <pointLight position={[-4, -2, 3]} intensity={2.0} color="#fc7a04" distance={14} />
        <TrackObjectStage activeTrackIndex={activeTrackIndex} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
