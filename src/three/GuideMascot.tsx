import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { BRAND_COLORS } from '../config/theme'

export type TrixMood =
  | 'happy'
  | 'excited'
  | 'curious'
  | 'focused'
  | 'surprised'
  | 'wink'

interface GuideMascotProps {
  isMobile: boolean
  reducedMotion: boolean
  scrollProgressRef: React.MutableRefObject<number>
  onMoodChange?: (mood: TrixMood) => void
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const x = -width / 2
  const y = -height / 2
  const r = Math.min(radius, width / 2, height / 2)
  const s = new THREE.Shape()
  s.moveTo(x + r, y)
  s.lineTo(x + width - r, y)
  s.quadraticCurveTo(x + width, y, x + width, y + r)
  s.lineTo(x + width, y + height - r)
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  s.lineTo(x + r, y + height)
  s.quadraticCurveTo(x, y + height, x, y + height - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

const TRAIL_COUNT = 14

export function GuideMascot({
  isMobile,
  reducedMotion,
  scrollProgressRef,
  onMoodChange,
}: GuideMascotProps) {
  const { viewport } = useThree()

  const rootRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)
  const gearOuterRef = useRef<THREE.Group>(null)
  const neuralRingRef = useRef<THREE.Mesh>(null)
  const leftHandRef = useRef<THREE.Group>(null)
  const rightHandRef = useRef<THREE.Group>(null)
  const chestCoreRef = useRef<THREE.Mesh>(null)

  // Face expression parts
  const eyeLeftRef = useRef<THREE.Mesh>(null)
  const eyeRightRef = useRef<THREE.Mesh>(null)
  const browLeftRef = useRef<THREE.Mesh>(null)
  const browRightRef = useRef<THREE.Mesh>(null)
  const mouthLineRef = useRef<THREE.Mesh>(null)
  const mouthSmileRef = useRef<THREE.Mesh>(null)
  const mouthORef = useRef<THREE.Mesh>(null)
  const cheekLeftRef = useRef<THREE.Mesh>(null)
  const cheekRightRef = useRef<THREE.Mesh>(null)

  const thrusterCoreRef = useRef<THREE.Mesh>(null)
  const thrusterOuterRef = useRef<THREE.Mesh>(null)
  const pulseRing1Ref = useRef<THREE.Mesh>(null)
  const pulseRing2Ref = useRef<THREE.Mesh>(null)
  const trailRef = useRef<THREE.Group>(null)

  // Raw pointer NDC tracked globally so pointer-events: none never blocks tracking
  const pointerNdc = useRef({ x: 0.55, y: 0.08, hasMoved: false })
  const prevPointer = useRef({ x: 0.55, y: 0.08 })
  const prevScroll = useRef(0)
  const lastReportedMood = useRef<TrixMood>('happy')
  const clickReactionTimer = useRef(0)
  const hoverMood = useRef<TrixMood | null>(null)
  const hopImpulse = useRef(0)
  const idleWinkTimer = useRef(6)
  const blinkTimer = useRef(0)

  const smoothState = useRef({
    x: isMobile ? 1.24 : 3.6,
    y: isMobile ? 2.48 : 0.25,
    z: 0.15,
    yaw: -0.25,
    bank: 0,
    pitch: 0,
    vx: 0,
    vy: 0,
  })
  const trailHistory = useRef<THREE.Vector3[]>(
    Array.from({ length: TRAIL_COUNT }, () => new THREE.Vector3()),
  )

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      pointerNdc.current.x = (e.clientX / w) * 2 - 1
      pointerNdc.current.y = -((e.clientY / h) * 2 - 1)
      pointerNdc.current.hasMoved = true

      // Detect what interactive element the cursor is over for contextual expressions
      const target = e.target as HTMLElement | null
      if (!target) {
        hoverMood.current = null
        return
      }
      const interactive = target.closest('a, button, [role="button"]') as HTMLElement | null
      if (interactive) {
        const text = (interactive.textContent || '').toLowerCase()
        if (
          text.includes('register') ||
          text.includes('spin') ||
          text.includes('explore') ||
          text.includes('prize')
        ) {
          hoverMood.current = 'excited'
        } else if (
          text.includes('track') ||
          text.includes('details') ||
          text.includes('?') ||
          text.includes('faq') ||
          interactive.getAttribute('aria-expanded') !== null
        ) {
          hoverMood.current = 'curious'
        } else {
          hoverMood.current = 'wink'
        }
      } else if (target.closest('#prizes, #sponsors')) {
        hoverMood.current = 'wink'
      } else if (target.closest('#schedule')) {
        hoverMood.current = 'focused'
      } else {
        hoverMood.current = null
      }
    }

    const handleClick = (e: PointerEvent) => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      pointerNdc.current.x = (e.clientX / w) * 2 - 1
      pointerNdc.current.y = -((e.clientY / h) * 2 - 1)
      pointerNdc.current.hasMoved = true
      clickReactionTimer.current = 1.25
      hopImpulse.current = 0.55
    }

    const handleLeave = () => {
      hoverMood.current = null
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerdown', handleClick, { passive: true })
    document.addEventListener('pointerleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleClick)
      document.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  const geometries = useMemo(() => {
    const helmet = new THREE.ExtrudeGeometry(createRoundedRectShape(0.98, 0.68, 0.24), {
      depth: 0.56,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.11,
      bevelThickness: 0.11,
      curveSegments: 16,
    })
    helmet.center()

    const visor = new THREE.ExtrudeGeometry(createRoundedRectShape(0.88, 0.5, 0.17), {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.035,
      bevelThickness: 0.035,
      curveSegments: 14,
    })
    visor.center()

    const body = new THREE.ExtrudeGeometry(createRoundedRectShape(0.56, 0.44, 0.16), {
      depth: 0.34,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.08,
      bevelThickness: 0.08,
      curveSegments: 12,
    })
    body.center()

    return { helmet, visor, body }
  }, [])

  const gearTeeth = useMemo(() => Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2), [])
  const neuralNodes = useMemo(() => Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2), [])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const elapsed = state.clock.elapsedTime
    const root = rootRef.current
    if (!root) return

    const s = smoothState.current
    const p = scrollProgressRef.current

    // Pointer delta velocity
    const rawVx = (pointerNdc.current.x - prevPointer.current.x) / Math.max(0.01, delta)
    const rawVy = (pointerNdc.current.y - prevPointer.current.y) / Math.max(0.01, delta)
    prevPointer.current.x = pointerNdc.current.x
    prevPointer.current.y = pointerNdc.current.y

    const scrollVel = (p - prevScroll.current) / Math.max(0.01, delta)
    prevScroll.current = p

    // Smooth click hop impulse decay
    if (clickReactionTimer.current > 0) {
      clickReactionTimer.current = Math.max(0, clickReactionTimer.current - delta)
    }
    hopImpulse.current = THREE.MathUtils.lerp(hopImpulse.current, 0, Math.min(1, delta * 7.5))

    // Idle playful wink countdown
    idleWinkTimer.current -= delta
    if (idleWinkTimer.current < -1.1) {
      idleWinkTimer.current = 11 + (Math.sin(elapsed) * 3)
    }

    // Target world position: sidekick offset beside cursor (desktop) or compact corner (mobile)
    const halfW = viewport.width * 0.5
    const halfH = viewport.height * 0.5
    const baseScale = isMobile ? 0.34 : 0.54

    let targetX: number
    let targetY: number

    if (isMobile) {
      // On touch devices, stay neatly perched at top-right clear of reading text
      targetX = Math.min(halfW - 0.52, 1.24)
      targetY = Math.min(halfH - 0.95, 2.48) + Math.sin(elapsed * 2.0) * 0.05 + hopImpulse.current * 0.45
    } else if (!pointerNdc.current.hasMoved) {
      // Before first mouse move, welcome crisply on the right wing
      targetX = Math.min(halfW - 0.85, 4.15)
      targetY = 0.25 + Math.sin(elapsed * 2.1) * 0.12
    } else {
      const cursorX = pointerNdc.current.x * halfW
      const cursorY = pointerNdc.current.y * halfH
      // Float cleanly beside cursor so TRIX never obscures the button/text you hover
      const sideOffset = cursorX > halfW - 1.9 ? -1.32 : 1.28
      const rawTx = cursorX + sideOffset
      const rawTy = cursorY + 0.06 + Math.sin(elapsed * 2.4) * 0.07 + hopImpulse.current

      targetX = THREE.MathUtils.clamp(rawTx, -(halfW - 0.78), halfW - 0.78)
      targetY = THREE.MathUtils.clamp(rawTy, -(halfH - 0.88), halfH - 1.1)
    }

    // Distance to target drives flight energy & banking
    const dx = targetX - s.x
    const dy = targetY - s.y
    const dist = Math.hypot(dx, dy)
    const speed = THREE.MathUtils.clamp(dist * 0.58 + Math.abs(scrollVel) * 0.7, 0, 1.2)
    const normSpeed = Math.min(1, speed)

    if (reducedMotion) {
      s.x = isMobile ? 1.24 : 4.15
      s.y = isMobile ? 2.48 : 0.2
      s.z = 0
      s.bank = 0
      s.pitch = 0
      s.yaw = -0.35
    } else {
      const followRate = isMobile ? 7.5 : 5.6
      const k = Math.min(1, delta * followRate)
      s.vx = THREE.MathUtils.lerp(s.vx, dx, Math.min(1, delta * 9))
      s.vy = THREE.MathUtils.lerp(s.vy, dy, Math.min(1, delta * 9))
      s.x = THREE.MathUtils.lerp(s.x, targetX, k)
      s.y = THREE.MathUtils.lerp(s.y, targetY, k)
      s.z = THREE.MathUtils.lerp(s.z, normSpeed * 0.55 + hopImpulse.current * 0.35, Math.min(1, delta * 7))

      const targetBank = THREE.MathUtils.clamp(-s.vx * 0.16, -0.45, 0.45)
      const targetPitch = THREE.MathUtils.clamp(-s.vy * 0.14 + scrollVel * 0.2, -0.32, 0.38)
      // Gently face toward the actual cursor pointer
      const lookX = pointerNdc.current.x * halfW - s.x
      const targetYaw = THREE.MathUtils.clamp(lookX * 0.38, -0.58, 0.58)

      s.bank = THREE.MathUtils.lerp(s.bank, targetBank, Math.min(1, delta * 8))
      s.pitch = THREE.MathUtils.lerp(s.pitch, targetPitch, Math.min(1, delta * 8))
      s.yaw = THREE.MathUtils.lerp(s.yaw, targetYaw, Math.min(1, delta * 8))
    }

    // Decide TRIX's active expression mood
    let mood: TrixMood = 'happy'
    if (clickReactionTimer.current > 0.65) {
      mood = 'surprised'
    } else if (clickReactionTimer.current > 0) {
      mood = 'wink'
    } else if (hoverMood.current) {
      mood = hoverMood.current
    } else if (Math.abs(rawVx) + Math.abs(rawVy) > 5.2 || Math.abs(scrollVel) > 0.42) {
      mood = 'focused'
    } else if (normSpeed > 0.58) {
      mood = 'excited'
    } else if (idleWinkTimer.current < 0) {
      mood = 'wink'
    }

    if (mood !== lastReportedMood.current) {
      lastReportedMood.current = mood
      onMoodChange?.(mood)
    }

    root.position.set(s.x, s.y, s.z)
    root.rotation.set(s.pitch, s.yaw, s.bank + (mood === 'curious' ? 0.16 : 0))
    root.scale.setScalar(baseScale * (1 + normSpeed * 0.08 + (mood === 'excited' ? 0.06 : 0)))

    // Subtle head look directly toward cursor
    if (headRef.current) {
      const hx = pointerNdc.current.x * 0.22
      const hy = -pointerNdc.current.y * 0.16
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, hx, Math.min(1, delta * 10))
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, hy, Math.min(1, delta * 10))
    }

    // Double halo speed mirrors mood & movement
    if (gearOuterRef.current) {
      const gearSpeed = mood === 'excited' ? 3.8 : mood === 'surprised' ? 5.2 : 0.6 + normSpeed * 3.0
      gearOuterRef.current.rotation.z += delta * gearSpeed
    }
    if (neuralRingRef.current) {
      neuralRingRef.current.rotation.z -= delta * (0.85 + normSpeed * 2.5)
      neuralRingRef.current.rotation.x = Math.sin(elapsed * 0.9) * 0.22 + 0.35
    }

    // Hands react to mood (cheer up on excited/surprised, point toward cursor when idle/curious)
    if (leftHandRef.current && rightHandRef.current) {
      const wave = Math.sin(elapsed * (mood === 'excited' ? 7.5 : 3.0)) * (mood === 'excited' ? 0.2 : 0.1)
      const raiseHands = mood === 'excited' || mood === 'surprised' ? 0.34 : 0
      leftHandRef.current.position.set(-0.74 - normSpeed * 0.1, -0.06 + raiseHands + wave, 0.25)
      leftHandRef.current.rotation.z = mood === 'surprised' ? 0.95 : 0.45 + wave * 0.4
      rightHandRef.current.position.set(0.74 + normSpeed * 0.1, -0.06 + raiseHands - wave, 0.25)
      rightHandRef.current.rotation.z = mood === 'surprised' ? -0.95 : -0.45 - wave * 0.4
    }

    // Periodic natural blink
    blinkTimer.current += delta
    const inBlink =
      mood !== 'surprised' &&
      mood !== 'wink' &&
      blinkTimer.current > 3.55 &&
      blinkTimer.current < 3.69
    if (blinkTimer.current > 3.8) blinkTimer.current = 0

    // Animate eyes, brows, mouth & blush cheeks per expression
    const lerpV = Math.min(1, delta * 14)
    const eyeL = eyeLeftRef.current
    const eyeR = eyeRightRef.current
    const browL = browLeftRef.current
    const browR = browRightRef.current
    const mLine = mouthLineRef.current
    const mSmile = mouthSmileRef.current
    const mO = mouthORef.current
    const chL = cheekLeftRef.current
    const chR = cheekRightRef.current

    if (eyeL && eyeR && browL && browR && mLine && mSmile && mO && chL && chR) {
      let lx = 1
      let ly = 1
      let rx = 1
      let ry = 1
      let eyeColor = '#ffb061'
      let showBrows = false
      let browRot = 0
      let lineOpacity = 0
      let smileOpacity = 0
      let oOpacity = 0
      let cheekOpacity = 0

      if (mood === 'excited') {
        lx = 1.24; ly = 1.28; rx = 1.24; ry = 1.28
        eyeColor = '#ffe3a8'
        smileOpacity = 1
        cheekOpacity = 0.55
      } else if (mood === 'curious') {
        lx = 1.18; ly = 1.2; rx = 0.92; ry = 0.72
        eyeColor = '#ffbe73'
        oOpacity = 0.85
        mO.scale.setScalar(0.65)
      } else if (mood === 'focused') {
        lx = 1.15; ly = 0.56; rx = 1.15; ry = 0.56
        eyeColor = '#fc7a04'
        showBrows = true
        browRot = -0.26
        lineOpacity = 1
      } else if (mood === 'surprised') {
        lx = 1.3; ly = 1.38; rx = 1.3; ry = 1.38
        eyeColor = '#fff2d1'
        oOpacity = 1
        mO.scale.setScalar(1.05)
      } else if (mood === 'wink') {
        lx = 1.15; ly = 0.14; rx = 1.18; ry = 1.16
        eyeColor = '#ffcf86'
        smileOpacity = 1
        cheekOpacity = 0.65
      } else {
        // happy
        lx = 1; ly = 1; rx = 1; ry = 1
        eyeColor = '#ffb061'
        smileOpacity = 0.95
        cheekOpacity = 0.25
      }

      if (inBlink) {
        ly = 0.1
        ry = 0.1
      }

      eyeL.scale.x = THREE.MathUtils.lerp(eyeL.scale.x, lx, lerpV)
      eyeL.scale.y = THREE.MathUtils.lerp(eyeL.scale.y, ly, lerpV)
      eyeR.scale.x = THREE.MathUtils.lerp(eyeR.scale.x, rx, lerpV)
      eyeR.scale.y = THREE.MathUtils.lerp(eyeR.scale.y, ry, lerpV)
      ;(eyeL.material as THREE.MeshBasicMaterial).color.set(eyeColor)
      ;(eyeR.material as THREE.MeshBasicMaterial).color.set(eyeColor)

      browL.visible = showBrows
      browR.visible = showBrows
      browL.rotation.z = browRot
      browR.rotation.z = -browRot

      ;(mLine.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (mLine.material as THREE.MeshBasicMaterial).opacity,
        lineOpacity,
        lerpV,
      )
      ;(mSmile.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (mSmile.material as THREE.MeshBasicMaterial).opacity,
        smileOpacity,
        lerpV,
      )
      ;(mO.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (mO.material as THREE.MeshBasicMaterial).opacity,
        oOpacity,
        lerpV,
      )
      ;(chL.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (chL.material as THREE.MeshBasicMaterial).opacity,
        cheekOpacity,
        lerpV,
      )
      ;(chR.material as THREE.MeshBasicMaterial).opacity = THREE.MathUtils.lerp(
        (chR.material as THREE.MeshBasicMaterial).opacity,
        cheekOpacity,
        lerpV,
      )
    }

    // Chest reactor glow shifts warmer/brighter on excited/wink
    if (chestCoreRef.current) {
      const glowColor = mood === 'excited' || mood === 'wink' ? '#ffd996' : '#fff1d6'
      ;(chestCoreRef.current.material as THREE.MeshBasicMaterial).color.set(glowColor)
      const pulse = 1 + Math.sin(elapsed * (mood === 'excited' ? 12 : 4)) * 0.1
      chestCoreRef.current.scale.setScalar(pulse)
    }

    // Thruster flame flare synced to movement
    const flicker = 0.88 + Math.sin(elapsed * 26) * 0.12
    const flareLen = (0.72 + normSpeed * 1.38 + (mood === 'excited' ? 0.35 : 0)) * flicker
    if (thrusterCoreRef.current) {
      thrusterCoreRef.current.scale.set(0.85 + normSpeed * 0.2, flareLen * 0.82, 0.85 + normSpeed * 0.2)
    }
    if (thrusterOuterRef.current) {
      thrusterOuterRef.current.scale.set(1 + normSpeed * 0.35, flareLen * 1.12, 1 + normSpeed * 0.35)
      ;(thrusterOuterRef.current.material as THREE.MeshBasicMaterial).opacity = 0.28 + normSpeed * 0.32
    }

    if (pulseRing1Ref.current) {
      const p1 = (elapsed * (1.1 + normSpeed * 2.2)) % 1
      pulseRing1Ref.current.position.y = -0.34 - p1 * 0.48
      pulseRing1Ref.current.scale.setScalar(1 - p1 * 0.55)
      ;(pulseRing1Ref.current.material as THREE.MeshBasicMaterial).opacity = (1 - p1) * (0.42 + normSpeed * 0.38)
    }
    if (pulseRing2Ref.current) {
      const p2 = ((elapsed * (1.1 + normSpeed * 2.2)) + 0.5) % 1
      pulseRing2Ref.current.position.y = -0.34 - p2 * 0.48
      pulseRing2Ref.current.scale.setScalar(1 - p2 * 0.55)
      ;(pulseRing2Ref.current.material as THREE.MeshBasicMaterial).opacity = (1 - p2) * (0.42 + normSpeed * 0.38)
    }

    // Smooth spark wake behind TRIX as he follows your cursor
    const history = trailHistory.current
    for (let i = history.length - 1; i > 0; i--) {
      history[i].copy(history[i - 1])
    }
    history[0].set(s.x, s.y - 0.52 * baseScale, s.z - 0.14)

    if (trailRef.current) {
      const children = trailRef.current.children
      for (let i = 0; i < children.length; i++) {
        const mesh = children[i] as THREE.Mesh
        const pt = history[Math.min(i + 1, history.length - 1)]
        mesh.position.copy(pt)
        const falloff = 1 - i / children.length
        const sc = (0.03 + normSpeed * 0.12) * falloff * baseScale
        mesh.scale.setScalar(Math.max(0.001, sc))
        ;(mesh.material as THREE.MeshBasicMaterial).opacity = (0.1 + normSpeed * 0.65) * falloff
      }
    }
  })

  return (
    <group>
      <group ref={rootRef}>
        <group ref={headRef} position={[0, 0.34, 0]}>
          <mesh geometry={geometries.helmet}>
            <meshPhysicalMaterial
              color="#191d30"
              metalness={0.58}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.12}
            />
          </mesh>
          <mesh position={[0, 0.4, 0.14]}>
            <boxGeometry args={[0.42, 0.045, 0.12]} />
            <meshStandardMaterial color="#e0e5ec" metalness={0.85} roughness={0.18} />
          </mesh>
          <mesh position={[0, 0.46, -0.06]}>
            <boxGeometry args={[0.11, 0.12, 0.38]} />
            <meshStandardMaterial
              color={BRAND_COLORS.specMaroonLifted}
              emissive={BRAND_COLORS.specMaroon}
              emissiveIntensity={0.45}
              metalness={0.6}
              roughness={0.28}
            />
          </mesh>

          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.62, 0, 0]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.19, 0.21, 0.14, 24]} />
                <meshStandardMaterial color="#d2d7e0" metalness={0.82} roughness={0.2} />
              </mesh>
              <mesh position={[side * 0.075, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                <torusGeometry args={[0.11, 0.022, 10, 20]} />
                <meshBasicMaterial color={BRAND_COLORS.specOrange} />
              </mesh>
              <mesh position={[side * 0.085, 0, 0]}>
                <sphereGeometry args={[0.055, 14, 14]} />
                <meshBasicMaterial color="#fff3dc" />
              </mesh>
            </group>
          ))}

          {/* Recessed glossy visor screen */}
          <mesh geometry={geometries.visor} position={[0, -0.01, 0.35]}>
            <meshPhysicalMaterial color="#04050a" metalness={0.94} roughness={0.05} clearcoat={1} />
          </mesh>

          {/* Expressive LED Eyes */}
          <mesh ref={eyeLeftRef} position={[-0.19, 0.05, 0.435]}>
            <capsuleGeometry args={[0.062, 0.09, 8, 16]} />
            <meshBasicMaterial color="#ffb061" />
          </mesh>
          <mesh ref={eyeRightRef} position={[0.19, 0.05, 0.435]}>
            <capsuleGeometry args={[0.062, 0.09, 8, 16]} />
            <meshBasicMaterial color="#ffb061" />
          </mesh>

          {/* Focused Brows */}
          <mesh ref={browLeftRef} visible={false} position={[-0.19, 0.16, 0.44]}>
            <boxGeometry args={[0.18, 0.03, 0.02]} />
            <meshBasicMaterial color="#fc7a04" />
          </mesh>
          <mesh ref={browRightRef} visible={false} position={[0.19, 0.16, 0.44]}>
            <boxGeometry args={[0.18, 0.03, 0.02]} />
            <meshBasicMaterial color="#fc7a04" />
          </mesh>

          {/* Cute glowing blush cheeks (excited/wink/happy) */}
          <mesh ref={cheekLeftRef} position={[-0.31, -0.07, 0.47]}>
            <circleGeometry args={[0.048, 16]} />
            <meshBasicMaterial color="#ff5e3a" transparent opacity={0.25} />
          </mesh>
          <mesh ref={cheekRightRef} position={[0.31, -0.07, 0.47]}>
            <circleGeometry args={[0.048, 16]} />
            <meshBasicMaterial color="#ff5e3a" transparent opacity={0.25} />
          </mesh>

          {/* Mouth variants (Line for focused, Curved Smile for happy/excited/wink, O for curious/surprised) */}
          <group position={[0, -0.14, 0.478]} rotation={[0, 0, Math.PI / 2]}>
            <mesh ref={mouthLineRef}>
              <capsuleGeometry args={[0.015, 0.14, 6, 10]} />
              <meshBasicMaterial color={BRAND_COLORS.specOrange} transparent opacity={0} />
            </mesh>
          </group>
          <mesh ref={mouthSmileRef} position={[0, -0.075, 0.478]} rotation={[0, 0, Math.PI + 0.32]}>
            <torusGeometry args={[0.1, 0.018, 10, 24, Math.PI - 0.64]} />
            <meshBasicMaterial color={BRAND_COLORS.specOrange} transparent opacity={0.95} />
          </mesh>
          <mesh ref={mouthORef} position={[0, -0.135, 0.478]}>
            <torusGeometry args={[0.056, 0.018, 10, 24]} />
            <meshBasicMaterial color="#ffe2a8" transparent opacity={0} />
          </mesh>

          {/* SPEC-inspired orange gear halo */}
          <group ref={gearOuterRef} position={[0, 0.04, -0.52]}>
            <mesh>
              <torusGeometry args={[0.74, 0.048, 12, 36]} />
              <meshStandardMaterial
                color={BRAND_COLORS.specOrange}
                emissive={BRAND_COLORS.specOrange}
                emissiveIntensity={0.62}
                metalness={0.72}
                roughness={0.22}
              />
            </mesh>
            {gearTeeth.map((angle, idx) => (
              <mesh
                key={idx}
                position={[Math.cos(angle) * 0.83, Math.sin(angle) * 0.83, 0]}
                rotation={[0, 0, angle]}
              >
                <boxGeometry args={[0.14, 0.13, 0.068]} />
                <meshStandardMaterial
                  color={BRAND_COLORS.specOrange}
                  emissive={BRAND_COLORS.specOrange}
                  emissiveIntensity={0.5}
                  metalness={0.72}
                  roughness={0.22}
                />
              </mesh>
            ))}
          </group>

          {/* Clustrix-inspired silver neural ring */}
          <mesh ref={neuralRingRef} position={[0, 0.02, -0.25]}>
            <torusGeometry args={[0.92, 0.012, 8, 48]} />
            <meshBasicMaterial color="#cfd6e2" transparent opacity={0.42} />
            {neuralNodes.map((angle, idx) => (
              <mesh key={idx} position={[Math.cos(angle) * 0.92, Math.sin(angle) * 0.92, 0]}>
                <sphereGeometry args={[0.036, 10, 10]} />
                <meshBasicMaterial color={idx % 2 === 0 ? '#ffffff' : BRAND_COLORS.specOrangeSoft} />
              </mesh>
            ))}
          </mesh>
        </group>

        {/* Torso + thruster */}
        <group position={[0, -0.34, 0]}>
          <mesh position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.29, 0.048, 12, 28]} />
            <meshStandardMaterial
              color={BRAND_COLORS.specMaroonLifted}
              emissive={BRAND_COLORS.specMaroon}
              emissiveIntensity={0.4}
              metalness={0.65}
              roughness={0.24}
            />
          </mesh>
          <mesh geometry={geometries.body} position={[0, 0.02, 0]}>
            <meshPhysicalMaterial
              color="#1b1f33"
              metalness={0.62}
              roughness={0.2}
              clearcoat={0.95}
              clearcoatRoughness={0.14}
            />
          </mesh>
          <mesh position={[0, 0.04, 0.31]}>
            <torusGeometry args={[0.095, 0.025, 12, 24]} />
            <meshBasicMaterial color={BRAND_COLORS.specOrange} />
          </mesh>
          <mesh ref={chestCoreRef} position={[0, 0.04, 0.302]}>
            <circleGeometry args={[0.06, 20]} />
            <meshBasicMaterial color="#fff1d6" transparent opacity={0.92} />
          </mesh>
          <mesh position={[0, -0.25, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.17, 0.042, 12, 24]} />
            <meshStandardMaterial color="#d2d7e0" metalness={0.88} roughness={0.18} />
          </mesh>
          <mesh ref={thrusterCoreRef} position={[0, -0.44, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.095, 0.36, 18]} />
            <meshBasicMaterial
              color="#fff0cf"
              transparent
              opacity={0.9}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh ref={thrusterOuterRef} position={[0, -0.5, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.18, 0.56, 20]} />
            <meshBasicMaterial
              color={BRAND_COLORS.specOrange}
              transparent
              opacity={0.38}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh ref={pulseRing1Ref} position={[0, -0.36, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.014, 8, 24]} />
            <meshBasicMaterial
              color={BRAND_COLORS.specOrangeSoft}
              transparent
              opacity={0.5}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh ref={pulseRing2Ref} position={[0, -0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.16, 0.014, 8, 24]} />
            <meshBasicMaterial
              color={BRAND_COLORS.specOrange}
              transparent
              opacity={0.4}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        {/* Expressive hands */}
        <group ref={leftHandRef} position={[-0.72, -0.14, 0]}>
          <mesh>
            <capsuleGeometry args={[0.095, 0.19, 8, 16]} />
            <meshPhysicalMaterial color="#d2d7e0" metalness={0.78} roughness={0.18} clearcoat={0.7} />
          </mesh>
          <mesh position={[0, 0.1, 0.085]}>
            <sphereGeometry args={[0.048, 12, 12]} />
            <meshBasicMaterial color={BRAND_COLORS.specOrange} />
          </mesh>
        </group>
        <group ref={rightHandRef} position={[0.72, -0.14, 0]}>
          <mesh>
            <capsuleGeometry args={[0.095, 0.19, 8, 16]} />
            <meshPhysicalMaterial color="#d2d7e0" metalness={0.78} roughness={0.18} clearcoat={0.7} />
          </mesh>
          <mesh position={[0, 0.1, 0.085]}>
            <sphereGeometry args={[0.048, 12, 12]} />
            <meshBasicMaterial color={BRAND_COLORS.specOrange} />
          </mesh>
        </group>
      </group>

      {/* Kinetic spark wake behind TRIX */}
      <group ref={trailRef}>
        {Array.from({ length: TRAIL_COUNT }).map((_, idx) => (
          <mesh key={idx}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshBasicMaterial
              color={idx % 3 === 0 ? '#fff1d6' : BRAND_COLORS.specOrange}
              transparent
              opacity={0.28}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}
