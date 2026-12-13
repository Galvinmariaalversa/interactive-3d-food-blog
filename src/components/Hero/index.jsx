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
  onProgress,
  onReady,
  scrollToStageRef,
  scrollToSectionRef,
}) {
  const wrapperRef = useRef(null)
  const introGroupRef = useRef(null)
  const finalGroupRef = useRef(null)
  const lenisRef = useRef(null)
  const tourTweenRef = useRef(null)

  const [activeStage, setActiveStage] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [heroInView, setHeroInView] = useState(true)
  const [isTourPlaying, setIsTourPlaying] = useState(false)
  const lastProgressRef = useRef(0)
  const [hasWebGL] = useState(() => checkWebGLSupport())

  const { isMobile } = useViewport()
  const reducedMotion = usePrefersReducedMotion()
  const { targetRef: pointerTargetRef } = useParallax(!isMobile && !reducedMotion)

  // Pause WebGL render loop whenever hero is scrolled out of view (major mobile battery & scroll win)
  useEffect(() => {
    const el = wrapperRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.01 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!hasWebGL) {
      onProgress?.(100)
      onReady?.()
    }
  }, [hasWebGL, onProgress, onReady])

  // Smooth scrolling with Lenis on desktop/wheel devices; native momentum touch scroll on mobile
  useEffect(() => {
    if (reducedMotion || isMobile) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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
  }, [reducedMotion, isMobile])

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
          // Throttle React re-renders during scroll while keeping DOM transform scrubbing at 60 FPS
          if (Math.abs(p - lastProgressRef.current) >= 0.03 || p < 0.02 || p > 0.98) {
            lastProgressRef.current = p
            setScrollProgress(p)
          }
          // Directly drive DOM opacity & transform for 60fps butter-smooth scrubbing
          if (introGroupRef.current) {
            introGroupRef.current.style.opacity = String(scrollState.heroTextOpacity)
            introGroupRef.current.style.transform = `translate3d(0, ${scrollState.heroTextY}px, 0)`
            introGroupRef.current.style.pointerEvents =
              scrollState.heroTextOpacity > 0.25 ? 'auto' : 'none'
          }
          if (finalGroupRef.current) {
            finalGroupRef.current.style.opacity = String(scrollState.finalTextOpacity)
            const yOffset = isMobile
              ? `translate3d(0, ${scrollState.finalTextY}px, 0)`
              : `translate3d(0, calc(-50% + ${scrollState.finalTextY}px), 0)`
            finalGroupRef.current.style.transform = yOffset
            finalGroupRef.current.style.pointerEvents =
              scrollState.finalTextOpacity > 0.35 ? 'auto' : 'none'
          }
        },
      })
    }, wrapperRef)

    return () => ctx.revert()
  }, [onStageChange, isMobile])

  // Stop cinematic auto-tour cleanly on manual user scroll/touch/wheel
  const stopAutoTour = () => {
    if (tourTweenRef.current) {
      tourTweenRef.current.kill()
      tourTweenRef.current = null
    }
    setIsTourPlaying(false)
  }

  useEffect(() => {
    if (!isTourPlaying) return
    const cancelOnInput = () => stopAutoTour()
    window.addEventListener('wheel', cancelOnInput, { passive: true, once: true })
    window.addEventListener('touchstart', cancelOnInput, { passive: true, once: true })
    return () => {
      window.removeEventListener('wheel', cancelOnInput)
      window.removeEventListener('touchstart', cancelOnInput)
    }
  }, [isTourPlaying])

  useEffect(() => {
    return () => {
      tourTweenRef.current?.kill()
    }
  }, [])

  // Real cinematic auto-tour gliding smoothly through Stages 1 -> 2 -> 3 -> 4
  const handleStartAutoTour = () => {
    if (isTourPlaying) {
      stopAutoTour()
      return
    }
    const wrapper = wrapperRef.current
    if (!wrapper) return
    const scrollable = Math.max(1, wrapper.offsetHeight - window.innerHeight)
    const startY = window.scrollY
    const endY = wrapper.offsetTop + 0.94 * scrollable

    // If user is already past the start of Stage 4, replay cleanly from Stage 1
    const effectiveStart = startY >= endY - 40 ? wrapper.offsetTop : startY
    if (effectiveStart !== startY) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(effectiveStart, { immediate: true })
      } else {
        window.scrollTo(0, effectiveStart)
      }
    }

    const proxy = { y: effectiveStart }
    setIsTourPlaying(true)

    const remainingRatio = Math.max(0.2, (endY - effectiveStart) / scrollable)
    tourTweenRef.current = gsap.to(proxy, {
      y: endY,
      duration: reducedMotion ? 1.2 : Math.max(2.8, remainingRatio * 7.5),
      ease: 'power1.inOut',
      onUpdate: () => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(proxy.y, { immediate: true })
        } else {
          window.scrollTo(0, proxy.y)
        }
      },
      onComplete: () => {
        tourTweenRef.current = null
        setIsTourPlaying(false)
      },
    })
  }

  // Expose programmatic stage jumper for ScrollIndicator dots
  useEffect(() => {
    if (!scrollToStageRef) return
    scrollToStageRef.current = (stageIndexOrObj) => {
      stopAutoTour()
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
      className="relative w-full min-h-[100svh] h-[220vh] md:h-[300vh]"
    >
      {/* Sticky Full-Viewport 3D Canvas Stage (svh prevents mobile address-bar jitter) */}
      <div className="sticky top-0 h-[100svh] md:h-[100vh] w-full overflow-hidden bg-[#292624]">
        {hasWebGL ? (
          <FoodScene
            pointerTargetRef={pointerTargetRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            active={heroInView}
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
          onWatchIntro={handleStartAutoTour}
          isTourPlaying={isTourPlaying}
          reducedMotion={reducedMotion}
        />

        <ScrollIndicator
          activeStage={activeStage}
          progress={scrollProgress}
          onSelectStage={(stage) => scrollToStageRef?.current?.(stage)}
        />

        {/* Minimal floating pause control while cinematic auto-tour is running */}
        {isTourPlaying && (
          <button
            type="button"
            onClick={stopAutoTour}
            aria-label="Pause hero tour"
            className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 cursor-pointer items-center gap-2.5 rounded-full border border-[#F28C45]/55 bg-[#241F1C]/86 px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F1E7] shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:bg-[#F28C45]"
          >
            <span className="h-2 w-2 rounded-full bg-[#F28C45] animate-pulse" />
            <span>Playing Story Tour</span>
            <span className="text-[#DCC8AD]/70">·</span>
            <span>Pause</span>
          </button>
        )}
      </div>
    </section>
  )
}
