import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { scrollState } from '../../animations/scrollTimeline'

/**
 * Generates a soft circular sprite texture for particles & steam wisps.
 */
function createSoftDotTexture(inner = 'rgba(255,244,226,0.9)', mid = 'rgba(255,224,185,0.35)') {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2)
  g.addColorStop(0, inner)
  g.addColorStop(0.45, mid)
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

function createParmesanFlakeTexture() {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#FBE8BF'
  ctx.beginPath()
  ctx.moveTo(14, 24)
  ctx.lineTo(36, 10)
  ctx.lineTo(54, 30)
  ctx.lineTo(40, 52)
  ctx.lineTo(16, 46)
  ctx.closePath()
  ctx.fill()
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.needsUpdate = true
  return tex
}

export function FloatingIngredients({
  pointerTargetRef,
  isMobile = false,
  reducedMotion = false,
}) {
  const [
    spaghettiTex,
    tomatoWholeTex,
    tomatoHalf1Tex,
    tomatoHalf2Tex,
    basil1Tex,
    basil2Tex,
    basil3Tex,
    parmesanTex,
    clothTex,
    grinderTex,
  ] = useTexture([
    '/assets/images/spaghetti-swirl.webp',
    '/assets/images/tomato-whole.webp',
    '/assets/images/tomato-half-1.webp',
    '/assets/images/tomato-half-2.webp',
    '/assets/images/basil-1.webp',
    '/assets/images/basil-2.webp',
    '/assets/images/basil-3.webp',
    '/assets/images/parmesan-wedge.webp',
    '/assets/images/kitchen-cloth.webp',
    '/assets/images/pepper-grinder.webp',
  ])

  useEffect(() => {
    const all = [
      spaghettiTex,
      tomatoWholeTex,
      tomatoHalf1Tex,
      tomatoHalf2Tex,
      basil1Tex,
      basil2Tex,
      basil3Tex,
      parmesanTex,
      clothTex,
      grinderTex,
    ]
    all.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 4
      t.needsUpdate = true
    })
  }, [
    spaghettiTex,
    tomatoWholeTex,
    tomatoHalf1Tex,
    tomatoHalf2Tex,
    basil1Tex,
    basil2Tex,
    basil3Tex,
    parmesanTex,
    clothTex,
    grinderTex,
  ])

  const spaghettiRef = useRef()
  const tomatoRefs = useRef([])
  const basilRefs = useRef([])
  const clothRef = useRef()
  const parmesanRef = useRef()
  const grinderRef = useRef()
  const parmesanParticlesRef = useRef()
  const spiceParticlesRef = useRef()
  const steamGroupRef = useRef()
  const smoothPointer = useRef({ x: 0, y: 0 })

  // Subtle curved spaghetti swirl geometry
  const spaghettiGeom = useMemo(() => {
    const geom = new THREE.PlaneGeometry(2.4, 3.4, 18, 22)
    const pos = geom.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      pos.setZ(i, Math.sin(y * 1.1) * 0.14 + Math.cos(x * 1.5) * 0.08)
    }
    geom.computeVertexNormals()
    return geom
  }, [])

  // Particle textures
  const steamTex = useMemo(
    () => createSoftDotTexture('rgba(255,244,230,0.42)', 'rgba(248,236,220,0.16)'),
    []
  )
  const spiceTex = useMemo(
    () => createSoftDotTexture('rgba(242,160,82,0.92)', 'rgba(242,140,69,0.28)'),
    []
  )
  const flakeTex = useMemo(() => createParmesanFlakeTexture(), [])

  useEffect(() => {
    return () => {
      spaghettiGeom.dispose()
      steamTex.dispose()
      spiceTex.dispose()
      flakeTex.dispose()
    }
  }, [spaghettiGeom, steamTex, spiceTex, flakeTex])

  // Independent tomato configurations matching the reference composition
  const tomatoes = useMemo(
    () => [
      {
        tex: tomatoWholeTex,
        base: [2.72, 1.98, 0.72],
        explode: [1.45, 0.92, 1.15],
        cook: [-0.92, -1.62, 0.2],
        settle: [-1.15, -2.65, -0.1],
        scale: 0.56,
        rotSpeed: 0.45,
        phase: 0.3,
      },
      {
        tex: tomatoHalf1Tex,
        base: [0.16, 1.1, 0.65],
        explode: [-1.35, 0.72, 1.3],
        cook: [1.28, -0.82, 0.25],
        settle: [1.28, -1.85, -0.12],
        scale: 0.48,
        rotSpeed: -0.52,
        phase: 1.7,
      },
      {
        tex: tomatoHalf2Tex,
        base: [-0.46, -1.25, 1.05],
        explode: [-1.5, -0.45, 1.45],
        cook: [1.85, 0.9, -0.1],
        settle: [1.82, 0.28, -0.35],
        scale: 0.5,
        rotSpeed: 0.38,
        phase: 2.9,
      },
      {
        tex: tomatoHalf1Tex,
        base: [1.72, -0.18, 0.88],
        explode: [0.85, 0.95, 1.45],
        cook: [-0.12, 0.05, 0.05],
        settle: [-0.24, -0.78, -0.18],
        scale: 0.42,
        rotSpeed: -0.42,
        phase: 4.1,
      },
    ],
    [tomatoWholeTex, tomatoHalf1Tex, tomatoHalf2Tex]
  )

  // Independent basil leaf configurations matching the reference composition
  const basils = useMemo(
    () => [
      {
        tex: basil2Tex,
        base: [0.86, 2.02, 0.6],
        explode: [-0.85, 1.1, 1.25],
        cook: [0.68, -1.45, 0.15],
        settle: [0.48, -2.55, -0.15],
        scale: 0.76,
        rotZ: 0.18,
        phase: 0.5,
      },
      {
        tex: basil1Tex,
        base: [-0.18, -0.12, 0.92],
        explode: [-1.45, 0.35, 1.5],
        cook: [1.55, -0.05, 0.15],
        settle: [1.45, -1.12, -0.18],
        scale: 0.78,
        rotZ: -0.32,
        phase: 1.4,
      },
      {
        tex: basil3Tex,
        base: [0.82, 0.18, 0.74],
        explode: [-0.55, 0.85, 1.3],
        cook: [0.65, -0.15, 0.2],
        settle: [0.62, -1.25, -0.1],
        scale: 0.48,
        rotZ: 0.45,
        phase: 2.3,
      },
      {
        tex: basil2Tex,
        base: [2.56, 0.28, 0.28],
        explode: [1.45, 0.6, 0.95],
        cook: [-0.85, -0.35, 0.35],
        settle: [-1.05, -1.38, 0.18],
        scale: 0.46,
        rotZ: -0.65,
        phase: 3.1,
      },
      {
        tex: basil2Tex,
        base: [-1.32, -1.78, 1.35],
        explode: [-0.95, -0.35, 0.7],
        cook: [0, 0, 0],
        settle: [0, -0.06, 0],
        scale: 0.86,
        rotZ: -0.08,
        phase: 4.5,
      },
    ],
    [basil1Tex, basil2Tex, basil3Tex]
  )

  // Procedural Parmesan flake particle buffers
  const flakeCount = isMobile ? 28 : 130
  const flakeData = useMemo(() => {
    const positions = new Float32Array(flakeCount * 3)
    const speeds = new Float32Array(flakeCount)
    const phases = new Float32Array(flakeCount)
    for (let i = 0; i < flakeCount; i++) {
      positions[i * 3] = 0.2 + (Math.random() - 0.5) * 4.4 + (isMobile ? 0 : 1.3)
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.2
      positions[i * 3 + 2] = -0.3 + Math.random() * 2.2
      speeds[i] = 0.18 + Math.random() * 0.32
      phases[i] = Math.random() * Math.PI * 2
    }
    return { positions, speeds, phases }
  }, [flakeCount, isMobile])

  // Procedural Spice / Pepper / Golden dust particle buffers
  const spiceCount = isMobile ? 22 : 95
  const spiceData = useMemo(() => {
    const positions = new Float32Array(spiceCount * 3)
    const phases = new Float32Array(spiceCount)
    for (let i = 0; i < spiceCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5
      positions[i * 3 + 2] = -1.8 + Math.random() * 4.2
      phases[i] = Math.random() * Math.PI * 2
    }
    return { positions, phases }
  }, [spiceCount])

  // Steam wisps above the skillet (visible mainly in Stage 3 & Stage 4)
  const steamWisps = useMemo(
    () =>
      Array.from({ length: isMobile ? 4 : 9 }, (_, i) => ({
        xOffset: (i - (isMobile ? 1.5 : 4)) * 0.28 + (Math.random() - 0.5) * 0.18,
        speed: 0.32 + Math.random() * 0.22,
        phase: Math.random() * 4.0,
        scale: 1.15 + Math.random() * 0.9,
      })),
    [isMobile]
  )

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const t = state.clock.elapsedTime
    const damp = 1 - Math.exp(-5.0 * dt)

    const tx = reducedMotion ? 0 : pointerTargetRef?.current?.x || 0
    const ty = reducedMotion ? 0 : pointerTargetRef?.current?.y || 0
    smoothPointer.current.x += (tx - smoothPointer.current.x) * damp
    smoothPointer.current.y += (ty - smoothPointer.current.y) * damp

    const explode = scrollState.explode
    const cook = scrollState.cook
    const settle = scrollState.settle
    const steamInt = scrollState.steamIntensity

    const mobShiftX = isMobile ? -1.42 : 0
    const mobShiftY = isMobile ? -0.42 : 0

    // 1. Spaghetti Swirl — rises & spirals in Stage 2, settles into skillet in Stage 3-4
    if (spaghettiRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.25 + 0.4) * 0.09
      const baseSpagX = (isMobile ? 0.08 : 1.72) + smoothPointer.current.x * 0.26
      const baseSpagY = (isMobile ? -0.05 : 0.72) + floatY + smoothPointer.current.y * 0.15
      spaghettiRef.current.position.set(
        baseSpagX - cook * (isMobile ? 0.05 : 0.32) - settle * (isMobile ? 0.05 : 0.28),
        baseSpagY + explode * 0.68 - cook * 0.34 - settle * 1.38,
        0.58 + explode * 0.55 - cook * 0.05 - settle * 0.08
      )
      spaghettiRef.current.rotation.set(
        (reducedMotion ? 0 : Math.sin(t * 0.7) * 0.04) + smoothPointer.current.y * 0.08,
        (reducedMotion ? 0 : Math.cos(t * 0.65) * 0.06) + explode * 0.32 - cook * 0.45 + smoothPointer.current.x * 0.14,
        -0.06 + explode * 0.12 - cook * 0.08 + settle * 0.04
      )
      const sScale = (isMobile ? 0.72 : 0.86) * (1 + explode * 0.14 - settle * 0.34)
      spaghettiRef.current.scale.set(sScale, sScale * (1 - settle * 0.18), sScale)
    }

    // 2. Independently animated Cherry Tomatoes
    tomatoes.forEach((cfg, i) => {
      const mesh = tomatoRefs.current[i]
      if (!mesh) return
      const bob = reducedMotion ? 0 : Math.sin(t * (1.1 + i * 0.18) + cfg.phase) * 0.11
      const spin = reducedMotion ? 0 : t * cfg.rotSpeed

      mesh.position.set(
        cfg.base[0] + mobShiftX + cfg.explode[0] * explode + cfg.cook[0] * cook + cfg.settle[0] * settle + smoothPointer.current.x * (0.28 + i * 0.04),
        cfg.base[1] + mobShiftY + bob + cfg.explode[1] * explode + cfg.cook[1] * cook + cfg.settle[1] * settle + smoothPointer.current.y * (0.18 + i * 0.03),
        cfg.base[2] + cfg.explode[2] * explode + cfg.cook[2] * cook + cfg.settle[2] * settle
      )
      mesh.rotation.set(
        smoothPointer.current.y * 0.14,
        smoothPointer.current.x * 0.18,
        spin * 0.42 + cfg.phase + explode * (i % 2 === 0 ? 1.1 : -1.1) + cook * 1.4
      )
      const sc = cfg.scale * (isMobile ? 0.78 : 1) * (1 + explode * 0.14 - settle * 0.22)
      mesh.scale.setScalar(sc)
    })

    // 3. Independently animated Basil Leaves
    basils.forEach((cfg, i) => {
      const mesh = basilRefs.current[i]
      if (!mesh) return
      const isCounterLeaf = i === 4
      const bob = reducedMotion || isCounterLeaf ? 0 : Math.sin(t * (0.95 + i * 0.15) + cfg.phase) * 0.1
      const flutter = reducedMotion || isCounterLeaf ? 0 : Math.sin(t * 1.4 + cfg.phase) * 0.09

      mesh.position.set(
        cfg.base[0] + (isCounterLeaf ? 0 : mobShiftX) + cfg.explode[0] * explode + cfg.cook[0] * cook + cfg.settle[0] * settle + smoothPointer.current.x * (isCounterLeaf ? 0.08 : 0.32),
        cfg.base[1] + (isCounterLeaf ? 0 : mobShiftY) + bob + cfg.explode[1] * explode + cfg.cook[1] * cook + cfg.settle[1] * settle + smoothPointer.current.y * (isCounterLeaf ? 0.04 : 0.2),
        cfg.base[2] + cfg.explode[2] * explode + cfg.cook[2] * cook + cfg.settle[2] * settle
      )
      mesh.rotation.set(
        flutter + smoothPointer.current.y * 0.16,
        smoothPointer.current.x * 0.2 + explode * (i % 2 === 0 ? 0.45 : -0.45),
        cfg.rotZ + flutter * 0.8 + explode * (i % 2 === 0 ? -0.35 : 0.35)
      )
      const sc = cfg.scale * (isMobile ? 0.76 : 1) * (1 + (isCounterLeaf ? 0 : explode * 0.12 - settle * 0.2))
      mesh.scale.setScalar(sc)
    })

    // 4. Foreground Countertop Props with subtle depth parallax
    if (clothRef.current) {
      clothRef.current.position.set(
        (isMobile ? -1.4 : -3.45) + smoothPointer.current.x * 0.1,
        (isMobile ? -2.25 : -1.92) + smoothPointer.current.y * 0.04 - settle * 0.14,
        1.55
      )
    }
    if (parmesanRef.current) {
      parmesanRef.current.position.set(
        (isMobile ? 1.55 : 3.45) + smoothPointer.current.x * 0.12,
        (isMobile ? -2.18 : -1.86) + smoothPointer.current.y * 0.05 - settle * 0.12,
        1.35
      )
    }
    if (grinderRef.current) {
      grinderRef.current.position.set(
        (isMobile ? 2.6 : 4.28) + smoothPointer.current.x * 0.08,
        (isMobile ? -1.2 : -0.92) + smoothPointer.current.y * 0.03 - settle * 0.08,
        -0.45
      )
    }

    // 5. Falling Parmesan Flakes
    if (parmesanParticlesRef.current && !reducedMotion) {
      const attr = parmesanParticlesRef.current.geometry.attributes.position
      for (let i = 0; i < flakeCount; i++) {
        let y = attr.getY(i) - flakeData.speeds[i] * dt * (1 + cook * 1.4)
        let x = attr.getX(i) + Math.sin(t * 0.8 + flakeData.phases[i]) * 0.0025
        if (y < -2.3) {
          y = 2.8 + Math.random() * 0.6
          x = 0.2 + (Math.random() - 0.5) * 4.4 + (isMobile ? 0 : 1.3)
        }
        attr.setXY(i, x, y)
      }
      attr.needsUpdate = true
    }

    // 6. Floating Spice Dust
    if (spiceParticlesRef.current && !reducedMotion) {
      spiceParticlesRef.current.rotation.y = Math.sin(t * 0.08) * 0.08 + smoothPointer.current.x * 0.06
      spiceParticlesRef.current.position.y = Math.sin(t * 0.35) * 0.08
    }

    // 7. Rising Steam Wisps during Stage 3 & Stage 4
    if (steamGroupRef.current) {
      steamGroupRef.current.children.forEach((sprite, i) => {
        const cfg = steamWisps[i]
        const cycle = ((t * cfg.speed + cfg.phase) % 2.8) / 2.8
        const baseX = (isMobile ? 0.1 : 1.32 - settle * 0.2) + cfg.xOffset
        const baseY = (isMobile ? -0.35 : -0.45 - settle * 0.72) + cycle * 2.15
        sprite.position.set(
          baseX + Math.sin(t * 1.1 + cfg.phase) * 0.16 * cycle,
          baseY,
          0.35 + (i % 3) * 0.12
        )
        const s = cfg.scale * (0.65 + cycle * 0.95)
        sprite.scale.set(s, s * 1.25, 1)
        const fade = Math.sin(cycle * Math.PI)
        sprite.material.opacity = fade * (0.12 + steamInt * 0.34) * (reducedMotion ? 0.3 : 1)
      })
    }
  })

  return (
    <group>
      {/* Floating Spaghetti Swirl */}
      <mesh ref={spaghettiRef} geometry={spaghettiGeom} position={[1.72, 0.72, 0.58]} scale={0.86}>
        <meshStandardMaterial
          map={spaghettiTex}
          transparent
          alphaTest={0.05}
          roughness={0.44}
          metalness={0.04}
        />
      </mesh>

      {/* Cherry Tomatoes */}
      {tomatoes.map((cfg, i) => (
        <mesh
          key={`tomato-${i}`}
          ref={(el) => (tomatoRefs.current[i] = el)}
          position={cfg.base}
          scale={cfg.scale}
        >
          <planeGeometry args={[1, 1]} />
          <meshStandardMaterial
            map={cfg.tex}
            transparent
            alphaTest={0.06}
            roughness={0.28}
            metalness={0.05}
          />
        </mesh>
      ))}

      {/* Basil Leaves */}
      {basils.map((cfg, i) => (
        <mesh
          key={`basil-${i}`}
          ref={(el) => (basilRefs.current[i] = el)}
          position={cfg.base}
          scale={cfg.scale}
        >
          <planeGeometry args={[1, 0.82]} />
          <meshStandardMaterial
            map={cfg.tex}
            transparent
            alphaTest={0.06}
            roughness={0.55}
            metalness={0.02}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Foreground Kitchen Cloth (Bottom Left) */}
      <mesh ref={clothRef} position={[-3.45, -1.92, 1.55]} scale={isMobile ? 0.72 : 0.96}>
        <planeGeometry args={[4.4, 2.3]} />
        <meshStandardMaterial
          map={clothTex}
          transparent
          alphaTest={0.05}
          roughness={0.92}
        />
      </mesh>

      {/* Parmesan Cheese Wedge (Bottom Right) */}
      <mesh ref={parmesanRef} position={[3.45, -1.86, 1.35]} scale={isMobile ? 0.72 : 0.88}>
        <planeGeometry args={[2.2, 1.05]} />
        <meshStandardMaterial
          map={parmesanTex}
          transparent
          alphaTest={0.05}
          roughness={0.72}
        />
      </mesh>

      {/* Wooden Pepper Grinder (Far Right Countertop) */}
      <mesh ref={grinderRef} position={[4.28, -0.92, -0.45]} scale={isMobile ? 0.72 : 0.92}>
        <planeGeometry args={[0.92, 2.82]} />
        <meshStandardMaterial
          map={grinderTex}
          transparent
          alphaTest={0.05}
          roughness={0.52}
        />
      </mesh>

      {/* Falling Parmesan Particles */}
      <points ref={parmesanParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={flakeCount}
            array={flakeData.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          map={flakeTex}
          size={isMobile ? 0.14 : 0.13}
          transparent
          alphaTest={0.1}
          opacity={0.9}
          depthWrite={false}
          color="#FFF2D6"
        />
      </points>

      {/* Floating Spice & Golden Sunlit Motes */}
      <points ref={spiceParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={spiceCount}
            array={spiceData.positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          map={spiceTex}
          size={isMobile ? 0.09 : 0.1}
          transparent
          opacity={0.62}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          color="#F5B26B"
        />
      </points>

      {/* Soft Rising Steam Wisps (Stages 3 & 4) */}
      <group ref={steamGroupRef}>
        {steamWisps.map((_, i) => (
          <sprite key={`steam-${i}`} position={[1.3, 0, 0.35]}>
            <spriteMaterial
              map={steamTex}
              transparent
              opacity={0}
              depthWrite={false}
              color="#FFF6EA"
            />
          </sprite>
        ))}
      </group>
    </group>
  )
}
