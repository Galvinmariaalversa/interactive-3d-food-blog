import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollState } from '../../animations/scrollTimeline'

const BASE_CAM_POS = new THREE.Vector3(0, 0.05, 8.2)

export function CameraController({ pointerTargetRef, isMobile = false, reducedMotion = false }) {
  const { camera } = useThree()
  const smoothPointer = useRef({ x: 0, y: 0 })
  const desiredPos = useRef(new THREE.Vector3())
  const desiredLook = useRef(new THREE.Vector3())

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05)
    const damp = 1 - Math.exp(-5.5 * dt)

    const tx = reducedMotion ? 0 : pointerTargetRef?.current?.x || 0
    const ty = reducedMotion ? 0 : pointerTargetRef?.current?.y || 0
    smoothPointer.current.x += (tx - smoothPointer.current.x) * damp
    smoothPointer.current.y += (ty - smoothPointer.current.y) * damp

    const p = scrollState.progress
    const explode = scrollState.explode
    const cook = scrollState.cook
    const settle = scrollState.settle
    const zoom = scrollState.cameraZoom

    // Base Z framing (slightly wider on mobile so composition fits vertically)
    const baseZ = isMobile ? 10.6 : BASE_CAM_POS.z

    // Subtle scroll-driven cinematic camera trajectory
    const scrollX = (cook * 0.58 - explode * 0.28 + settle * 0.12) * (isMobile ? 0.35 : 1)
    const scrollY = (explode * 0.18 + cook * 0.24 - settle * 0.18) * (isMobile ? 0.5 : 1)
    const scrollZ = -zoom * (isMobile ? 1.15 : 1.55)

    // Subtle pointer parallax that never fights scroll choreography
    const parallaxScale = isMobile || reducedMotion ? 0 : 1
    const px = smoothPointer.current.x * 0.42 * parallaxScale
    const py = smoothPointer.current.y * 0.22 * parallaxScale

    desiredPos.current.set(
      BASE_CAM_POS.x + scrollX + px,
      BASE_CAM_POS.y + scrollY + py,
      baseZ + scrollZ
    )

    camera.position.lerp(desiredPos.current, 1 - Math.exp(-6.5 * dt))

    // Gently shift look target toward the pan/dish during Stages 2-3
    const focusX = (isMobile ? 0 : 0.15) + cook * 0.55 + explode * 0.18 + smoothPointer.current.x * 0.12 * parallaxScale
    const focusY = (isMobile ? 0.2 : -0.05) + cook * 0.08 - settle * 0.18 + smoothPointer.current.y * 0.08 * parallaxScale
    const focusZ = 0.0 + p * 0.05

    desiredLook.current.set(focusX, focusY, focusZ)
    camera.lookAt(desiredLook.current)
  })

  return null
}
