import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Lightweight 2.5D floating decorative ingredient layer that moves with scroll
 * speed (scrubbed) and stays completely hidden from screen readers.
 * Respects reduced-motion preferences and avoids heavy WebGL canvases.
 */
export function FloatingIngredient({
  src,
  className = '',
  speed = -48,
  rotate = 16,
  reducedMotion = false,
  style = {},
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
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
    }, ref)

    return () => ctx.revert()
  }, [speed, rotate, reducedMotion])

  return (
    <img
      ref={ref}
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      style={style}
      className={`pointer-events-none select-none will-change-transform drop-shadow-[0_18px_28px_rgba(0,0,0,0.4)] ${className}`}
    />
  )
}
