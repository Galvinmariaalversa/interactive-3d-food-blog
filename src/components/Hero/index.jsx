import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FoodScene } from '../../scene/FoodScene'
import { HeroContent } from '../HeroContent'
import { ScrollIndicator } from '../ScrollIndicator'
import {
  createHeroScrollTimeline,
  scrollState,
  STAGES,
} from '../../animations/scrollTimeline'
import {
  checkWebGLSupport,
  useParallax,
  usePrefersReducedMotion,
  useViewport,
} from '../../hooks/useParallax'

gsap.registerPlugin(ScrollTrigger)

export function Hero({
  onStageChange,
  onExploreRecipes,
  onWatchIntro,
  onProgress,
  onReady,
  scrollToStageRef,
  scrollToSectionRef,
}) {
  const wrapperRef = useRef(null)
  const introGroupRef = useRef(null)
  const finalGroupRef = useRef(null)
  const lenisRef = useRef(null)

  const [activeStage, setActiveStage] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [hasWebGL] = useState(() => checkWebGLSupport())

  const { isMobile } = useViewport()
  const reducedMotion = usePrefersReducedMotion()
  const { targetRef: pointerTargetRef } = useParallax(!isMobile && !reducedMotion)

  useEffect(() => {
    if (!hasWebGL) {
      onProgress?.(100)
      onReady?.()
    }
  }, [hasWebGL, onProgress, onReady])

  // Smooth scrolling with Lenis synchronized to GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const rafFn = (time) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(rafFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafFn)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  // GSAP ScrollTrigger timeline across the 300vh pinned hero container
  useEffect(() => {
    if (!wrapperRef.current) return

    const ctx = gsap.context(() => {
      createHeroScrollTimeline({
        triggerEl: wrapperRef.current,
        onStageChange: (stage) => {
          setActiveStage(stage)
          onStageChange?.(stage)
        },
        onProgressUpdate: (p) => {
          setScrollProgress(p)
          // Directly drive DOM opacity & transform for 60fps butter-smooth scrubbing
          if (introGroupRef.current) {
            introGroupRef.current.style.opacity = String(scrollState.heroTextOpacity)
            introGroupRef.current.style.transform = `translate3d(0, ${scrollState.heroTextY}px, 0)`
            introGroupRef.current.style.pointerEvents =
              scrollState.heroTextOpacity > 0.25 ? 'auto' : 'none'
          }
          if (finalGroupRef.current) {
            finalGroupRef.current.style.opacity = String(scrollState.finalTextOpacity)
            finalGroupRef.current.style.transform = `translate3d(0, calc(-50% + ${scrollState.finalTextY}px), 0)`
            finalGroupRef.current.style.pointerEvents =
              scrollState.finalTextOpacity > 0.35 ? 'auto' : 'none'
          }
        },
      })
    }, wrapperRef)

    return () => ctx.revert()
  }, [onStageChange])

  // Expose programmatic stage jumper for ScrollIndicator dots
  useEffect(() => {
    if (!scrollToStageRef) return
    scrollToStageRef.current = (stageIndexOrObj) => {
      const stage =
        typeof stageIndexOrObj === 'number'
          ? STAGES[stageIndexOrObj] || STAGES[0]
          : stageIndexOrObj
      const wrapper = wrapperRef.current
      if (!wrapper) return
      const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight)
      const targetY = wrapper.offsetTop + stage.targetProgress * scrollable
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 1.0 })
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' })
      }
    }
  }, [scrollToStageRef])

  // Share the single Lenis instance for smooth section navigation
  useEffect(() => {
    if (!scrollToSectionRef) return
    scrollToSectionRef.current = (sectionId) => {
      const el = document.getElementById(sectionId)
      if (!el) return
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { duration: 1.1 })
      } else {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [scrollToSectionRef])

  return (
    <section
      id="hero"
      ref={wrapperRef}
      aria-label="FoodBlog Interactive 3D Hero"
      className="relative w-full min-h-[100vh]"
      style={{ height: '300vh' }}
    >
      {/* Sticky Full-Viewport 3D Canvas Stage (text & indicators scroll cleanly away with the canvas) */}
      <div className="sticky top-0 h-[100vh] w-full overflow-hidden bg-[#292624]">
        {hasWebGL ? (
          <FoodScene
            pointerTargetRef={pointerTargetRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            onProgress={onProgress}
            onReady={onReady}
          />
        ) : (
          /* Graceful static fallback when WebGL is unavailable */
          <img
            src="/assets/images/reference-fallback.jpg"
            alt="FoodBlog skillet with floating spaghetti, cherry tomatoes, and fresh basil"
            className="h-full w-full object-cover object-center"
          />
        )}

        {/* Cinematic readability vignette matching the reference warmth & contrast */}
        <div className="hero-vignette pointer-events-none absolute inset-0" />

        {/* Bottom seamless charcoal fade preparing the Stage 4 transition */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#292624] via-[#292624]/45 to-transparent transition-opacity duration-300"
          style={{ opacity: Math.min(1, scrollState.settle * 0.95 + 0.15) }}
        />

        {/* Hero text & stage indicators scoped strictly inside the sticky hero */}
        <HeroContent
          introGroupRef={introGroupRef}
          finalGroupRef={finalGroupRef}
          onExploreRecipes={onExploreRecipes}
          onWatchIntro={onWatchIntro}
          reducedMotion={reducedMotion}
        />

        <ScrollIndicator
          activeStage={activeStage}
          progress={scrollProgress}
          onSelectStage={(stage) => scrollToStageRef?.current?.(stage)}
        />
      </div>
    </section>
  )
}
