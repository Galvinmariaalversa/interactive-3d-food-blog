import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useProgress, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { Lighting } from '../Lighting'
import { CameraController } from '../CameraController'
import { FryingPan } from '../FryingPan'
import { FloatingIngredients } from '../FloatingIngredients'

function KitchenBackground({ pointerTargetRef, reducedMotion = false }) {
  const meshRef = useRef()
  const { viewport } = useThree()
  const bgTex = useTexture('/assets/images/kitchen-bg.webp')

  useEffect(() => {
    bgTex.colorSpace = THREE.SRGBColorSpace
    bgTex.anisotropy = 4
    bgTex.needsUpdate = true
  }, [bgTex])

  // Oversize slightly so camera parallax never exposes edges
  const targetAspect = 16 / 9
  const viewAtBg = viewport.getCurrentViewport(undefined, [0, 0, -3.2])
  let planeW = viewAtBg.width * 1.18
  let planeH = planeW / targetAspect
  if (planeH < viewAtBg.height * 1.18) {
    planeH = viewAtBg.height * 1.18
    planeW = planeH * targetAspect
  }

  useFrame((_, rawDelta) => {
    if (!meshRef.current || reducedMotion) return
    const dt = Math.min(rawDelta, 0.05)
    const tx = pointerTargetRef?.current?.x || 0
    const ty = pointerTargetRef?.current?.y || 0
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, -tx * 0.14, 1 - Math.exp(-3.5 * dt))
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, -ty * 0.08, 1 - Math.exp(-3.5 * dt))
  })

  return (
    <mesh ref={meshRef} position={[0, 0, -3.2]}>
      <planeGeometry args={[planeW, planeH]} />
      <meshBasicMaterial map={bgTex} toneMapped={false} />
    </mesh>
  )
}

function ProgressBridge({ onProgress, onReady }) {
  const { progress, active } = useProgress()
  useEffect(() => {
    // Defer parent state updates off the render phase so sibling useTexture calls never trigger warnings
    const id = window.requestAnimationFrame(() => {
      onProgress?.(progress)
      if (!active && progress >= 100) {
        onReady?.()
      }
    })
    return () => window.cancelAnimationFrame(id)
  }, [progress, active, onProgress, onReady])
  return null
}

export function FoodScene({
  pointerTargetRef,
  isMobile = false,
  reducedMotion = false,
  active = true,
  onProgress,
  onReady,
}) {
  return (
    <div className="h-full w-full">
      <Canvas
        frameloop={active ? 'always' : 'demand'}
        dpr={[1, isMobile ? 1.25 : 1.75]}
        camera={{ position: [0, 0.05, isMobile ? 10.6 : 8.2], fov: 36, near: 0.1, far: 45 }}
        gl={{
          antialias: !isMobile,
          alpha: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        style={{ background: '#292624' }}
      >
        <color attach="background" args={['#292624']} />
        <fog attach="fog" args={['#292624', 12, 26]} />

        <Lighting />
        <CameraController
          pointerTargetRef={pointerTargetRef}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
        />

        <ProgressBridge onProgress={onProgress} onReady={onReady} />

        <Suspense fallback={null}>
          <KitchenBackground
            pointerTargetRef={pointerTargetRef}
            reducedMotion={reducedMotion}
          />
          <FryingPan
            pointerTargetRef={pointerTargetRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
          <FloatingIngredients
            pointerTargetRef={pointerTargetRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
