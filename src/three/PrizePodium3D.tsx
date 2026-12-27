import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { BRAND_COLORS } from '../config/theme'

function PodiumMesh({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const trophyRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)

  useFrame((state, rawDelta) => {
    if (reducedMotion) return
    const d = Math.min(rawDelta, 0.05)
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.45) * 0.28
    }
    if (trophyRef.current) {
      trophyRef.current.rotation.y += d * 0.9
      trophyRef.current.position.y = 2.08 + Math.sin(state.clock.elapsedTime * 2.2) * 0.08
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += d * 0.55
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.78, 0]}>
      {/* Base floor disc */}
      <mesh position={[0, -0.1, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[2.5, 2.7, 0.14, 48]} />
        <meshStandardMaterial color="#111320" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* 2nd Place (Left - Silver) */}
      <group position={[-1.35, 0.5, 0]}>
        <mesh>
          <boxGeometry args={[1.05, 1.0, 0.9]} />
          <meshPhysicalMaterial color="#272c3f" metalness={0.78} roughness={0.22} clearcoat={0.8} />
        </mesh>
        <mesh position={[0, 0.52, 0]}>
          <boxGeometry args={[1.08, 0.06, 0.93]} />
          <meshStandardMaterial color="#d8dde6" emissive="#9aa0a6" emissiveIntensity={0.3} metalness={0.9} roughness={0.18} />
        </mesh>
      </group>

      {/* 1st Place (Center - Orange Gold) */}
      <group position={[0, 0.78, 0.12]}>
        <mesh>
          <boxGeometry args={[1.22, 1.56, 1.05]} />
          <meshPhysicalMaterial color="#1b1829" metalness={0.82} roughness={0.18} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.8, 0]}>
          <boxGeometry args={[1.26, 0.08, 1.08]} />
          <meshStandardMaterial
            color={BRAND_COLORS.specOrange}
            emissive={BRAND_COLORS.specOrange}
            emissiveIntensity={0.85}
            metalness={0.8}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* Floating trophy diamond above 1st place */}
      <mesh ref={trophyRef} position={[0, 2.08, 0.12]}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color="#ffca7a"
          emissive={BRAND_COLORS.specOrange}
          emissiveIntensity={0.9}
          metalness={0.9}
          roughness={0.12}
        />
      </mesh>
      <mesh ref={ringRef} position={[0, 2.08, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.02, 8, 36]} />
        <meshBasicMaterial color={BRAND_COLORS.specOrangeSoft} transparent opacity={0.75} />
      </mesh>

      {/* 3rd Place (Right - Crimson) */}
      <group position={[1.35, 0.36, 0]}>
        <mesh>
          <boxGeometry args={[1.05, 0.72, 0.9]} />
          <meshPhysicalMaterial color="#23141a" metalness={0.72} roughness={0.26} clearcoat={0.7} />
        </mesh>
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[1.08, 0.06, 0.93]} />
          <meshStandardMaterial
            color={BRAND_COLORS.specMaroonLifted}
            emissive={BRAND_COLORS.specMaroon}
            emissiveIntensity={0.55}
            metalness={0.7}
            roughness={0.22}
          />
        </mesh>
      </group>
    </group>
  )
}

interface PrizePodium3DProps {
  webglSupported: boolean
  reducedMotion: boolean
}

export function PrizePodium3D({ webglSupported, reducedMotion }: PrizePodium3DProps) {
  if (!webglSupported) return null

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#090a11]/75 sm:h-64">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.15, 5.2], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 6, 5]} intensity={2.0} />
        <pointLight position={[0, 2.5, 2]} intensity={2.5} color="#fc7a04" distance={12} />
        <pointLight position={[-3, 0, 2]} intensity={1.2} color="#cfd4dc" distance={10} />
        <pointLight position={[3, 0, 2]} intensity={1.4} color="#b8212f" distance={10} />
        <PodiumMesh reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  )
}
