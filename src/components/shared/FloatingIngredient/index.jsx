import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Interactive 2.5D floating ingredient for supporting editorial sections:
 * - Outer layer: GSAP ScrollTrigger scrub parallax (vertical + gentle rotation)
 * - Middle layer: Continuous ambient GPU drift/sway so it feels alive even when paused
 * - Inner image: Interactive hover tilt, pointer magnetic shift, and tap/click spin-bounce
 * Respects prefers-reduced-motion and stays hidden from screen readers.
 */
export function FloatingIngredient({
  src,
  className = '',
  speed = -48,
  rotate = 16,
  drift = 'a', // 'a' | 'b' | 'soft'
  reducedMotion = false,
  style = {},
}) {
  const scrollWrapRef = useRef(null)
  const imgRef = useRef(null)

  useEffect(() => {
    const el = scrollWrapRef.current
    if (!el || reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: speed,
        rotation: rotate,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      })
    }, scrollWrapRef)

    return () => ctx.revert()
  }, [speed, rotate, reducedMotion])

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !imgRef.current) return
    const rect = imgRef.current.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28
    gsap.to(imgRef.current, {
      x: dx,
      y: dy,
      rotation: dx * 0.35,
      scale: 1.12,
      duration: 0.4,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  const handlePointerLeave = () => {
    if (!imgRef.current) return
    gsap.to(imgRef.current, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.65,
      ease: 'elastic.out(1, 0.45)',
      overwrite: 'auto',
    })
  }

  const handleTap = () => {
    if (reducedMotion || !imgRef.current) return
    gsap.fromTo(
      imgRef.current,
      { scale: 1.0, rotation: 0 },
      {
        scale: 1.22,
        rotation: rotate >= 0 ? 28 : -28,
        duration: 0.28,
        ease: 'power2.out',
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          gsap.to(imgRef.current, { scale: 1, rotation: 0, duration: 0.4, ease: 'elastic.out(1, 0.5)' })
        },
      }
    )
  }

  const driftClass = reducedMotion
    ? ''
    : drift === 'b'
      ? 'ingredient-drift-b'
      : drift === 'soft'
        ? 'ingredient-sway-soft'
        : 'ingredient-drift-a'

  return (
    <div
      ref={scrollWrapRef}
      style={style}
      aria-hidden="true"
      className={`pointer-events-none select-none will-change-transform ${className}`}
    >
      <div className={driftClass}>
        <img
          ref={imgRef}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleTap}
          className="pointer-events-auto h-full w-full cursor-pointer object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-[filter] duration-300 hover:drop-shadow-[0_22px_34px_rgba(242,140,69,0.3)] will-change-transform"
        />
      </div>
    </div>
  )
}
