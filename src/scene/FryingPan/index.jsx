import { useMemo, useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { scrollState } from '../../animations/scrollTimeline'

/**
 * FryingPan Layer
 *
 * Uses a high-resolution transparent cutout mapped onto a slightly curved
 * 3D surface for subtle volumetric lighting & perspective depth.
 *
 * GLB Upgrade Path:
 * Replace this texture plane with `useGLTF('/assets/models/frying-pan.glb')`
 * keeping the same outer `<group ref={groupRef}>` animation rig.
 */
export function FryingPan({ pointerTargetRef, isMobile = false, reducedMotion = false }) {
  const groupRef = useRef()
  const shadowRef = useRef()
  const smoothPointer = useRef({ x: 0, y: 0 })

  const panTex = useTexture('/assets/images/frying-pan.webp')

  useEffect(() => {
    panTex.colorSpace = THREE.SRGBColorSpace
    panTex.anisotropy = 4
    panTex.needsUpdate = true
  }, [panTex])

  // Subtle curved plane geometry gives a more volumetric feel during rotation
  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(4.6, 3.3, 24, 16)
    const pos = geom.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      // Gentle convex bowl curve in Z
      const curve = Math.max(0, 1 - (x * x) / 6.5 - (y * y) / 4.2) * 0.22
      pos.setZ(i, curve)
    }
    geom.computeVertexNormals()
    return geom
  }, [])

  // Soft radial shadow texture for the countertop beneath the pan
  const shadowTexture = useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2)
    grad.addColorStop(0, 'rgba(18, 12, 8, 0.78)')
    grad.addColorStop(0.55, 'rgba(18, 12, 8, 0.32)')
    grad.addColorStop(1, 'rgba(18, 12, 8, 0)')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(canvas)
    tex.needsUpdate = true
    return tex
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
      shadowTexture.dispose()
    }
  }, [geometry, shadowTexture])

  const basePos = isMobile ? [0.05, -1.08, 0.45] : [1.88, -0.62, 0.45]
  const baseScale = isMobile ? 0.72 : 0.94

  useFrame((state, rawDelta) => {
    if (!groupRef.current) return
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

    // Gentle vertical float + slow rotational breathing
    const floatAmp = reducedMotion ? 0 : (1 - settle * 0.85) * 0.11
    const floatY = Math.sin(t * 1.15) * floatAmp
    const swayX = reducedMotion ? 0 : Math.cos(t * 0.75) * 0.045 * (1 - settle * 0.7)
    const swayY = reducedMotion ? 0 : Math.sin(t * 0.6) * 0.055 * (1 - settle * 0.7)

    // Scroll choreography: pan shifts toward center slightly in Stage 3, then descends onto countertop in Stage 4
    const targetX = basePos[0] + (isMobile ? 0 : -cook * 0.45 - settle * 0.35) + smoothPointer.current.x * 0.18
    const targetY = basePos[1] + floatY + explode * 0.12 - settle * 0.86 + smoothPointer.current.y * 0.11
    const targetZ = basePos[2] + cook * 0.32 + settle * 0.18

    groupRef.current.position.set(targetX, targetY, targetZ)

    const rotX = swayX - cook * 0.08 + settle * 0.1 + smoothPointer.current.y * 0.09
    const rotY = swayY + explode * 0.12 - cook * 0.14 + smoothPointer.current.x * 0.14
    const rotZ = -0.02 + Math.sin(t * 0.8) * 0.015 * (reducedMotion ? 0 : 1 - settle) - cook * 0.04 + settle * 0.06
    groupRef.current.rotation.set(rotX, rotY, rotZ)

    const scale = baseScale * (1 + cook * 0.06 - settle * 0.04)
    groupRef.current.scale.setScalar(scale)

    // Update countertop contact shadow directly under the pan
    if (shadowRef.current) {
      shadowRef.current.position.set(targetX - 0.35, -1.96, 0.25)
      const sScale = 0.88 + settle * 0.28 + cook * 0.08
      shadowRef.current.scale.set(sScale * 1.35, sScale * 0.34, 1)
      shadowRef.current.material.opacity = 0.28 + settle * 0.56 + cook * 0.12
    }
  })

  return (
    <>
      <group ref={groupRef} position={basePos} scale={baseScale}>
        <mesh geometry={geometry}>
          <meshStandardMaterial
            map={panTex}
            transparent
            alphaTest={0.04}
            roughness={0.58}
            metalness={0.14}
            envMapIntensity={0.4}
          />
        </mesh>
      </group>

      {/* Soft grounded shadow on wooden countertop */}
      <mesh
        ref={shadowRef}
        position={[basePos[0] - 0.35, -1.96, 0.25]}
        rotation={[-Math.PI / 2 + 0.12, 0, 0]}
      >
        <planeGeometry args={[3.4, 2.2]} />
        <meshBasicMaterial
          map={shadowTexture}
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>
    </>
  )
}
