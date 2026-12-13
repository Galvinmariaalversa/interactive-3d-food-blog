import { useEffect, useRef } from 'react'
import { ArrowRight, Play, Pause } from 'lucide-react'
import gsap from 'gsap'

function MagneticButton({ children, className = '', onClick, type = 'button', ...props }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22
    gsap.to(el, {
      x,
      y,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.45)',
      overwrite: 'auto',
    })
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      {...props}
    >
      {children}
    </button>
  )
}

export function HeroContent({
  introGroupRef,
  finalGroupRef,
  onExploreRecipes,
  onWatchIntro,
  isTourPlaying = false,
  reducedMotion = false,
}) {
  const revealContainerRef = useRef(null)

  // Staggered editorial entrance reveal on initial load
  useEffect(() => {
    if (reducedMotion || !revealContainerRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.35,
        clearProps: 'transform,opacity',
      })
    }, revealContainerRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-start md:items-center">
      {/* Subtle mobile top scrim so headline stays crisp above the 3D scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-[#1f1a17]/82 via-[#1f1a17]/48 to-transparent md:hidden"
      />
      <div className="relative mx-auto w-full max-w-[1680px] px-5 sm:px-10 lg:px-16 xl:px-24">
        {/* Stage 1 Intro Hero Copy */}
        <div
          ref={introGroupRef}
          className="pointer-events-auto max-w-[540px] pt-22 pb-6 sm:pt-28 md:pb-8 md:pt-8 lg:max-w-[600px] will-change-transform"
        >
          <div ref={revealContainerRef}>
            {/* Eyebrow */}
            <p className="hero-stagger mb-3.5 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#F8F1E7]/82 sm:mb-5 sm:gap-2.5 sm:text-[12px] sm:tracking-[0.26em]">
              <span>Recipes</span>
              <span className="h-1 w-1 rounded-full bg-[#F28C45]" />
              <span>Stories</span>
              <span className="h-1 w-1 rounded-full bg-[#F28C45]" />
              <span>Food Culture</span>
            </p>

            {/* Main Headline */}
            <h1 className="font-editorial text-[2.35rem] font-bold leading-[1.06] tracking-[-0.02em] text-[#F8F1E7] sm:text-[3.25rem] lg:text-[4.25rem] xl:text-[4.75rem]">
              <span className="hero-stagger block">A Food Blog</span>
              <span className="hero-stagger block">for Curious</span>
              <span className="hero-stagger block">
                <span>Food </span>
                <span className="relative inline-block text-[#F28C45]">
                  Lovers
                  {/* Hand-drawn warm orange underline */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 210 18"
                    fill="none"
                    className="absolute -bottom-2 left-0 w-full text-[#F28C45]/90"
                  >
                    <path
                      d="M3 13.5C52 5.2 128 3.1 207 10.2"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  {/* 3 subtle hand-drawn orange burst strokes */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 38 46"
                    fill="none"
                    className="absolute -right-8 top-0 hidden h-10 w-8 text-[#F28C45] sm:block lg:-right-10 lg:top-1 lg:h-12 lg:w-9"
                  >
                    <path
                      d="M5 12L17 3"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10 23L31 19"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M8 34L22 41"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="hero-stagger mt-4 max-w-[330px] text-[14px] leading-[1.6] text-[#F8F1E7]/85 sm:mt-7 sm:max-w-[420px] sm:text-[16.5px] sm:leading-[1.68]">
              Discover delicious recipes, food stories, and cooking tips — all in
              one flavorful place.
            </p>

            {/* CTAs */}
            <div className="hero-stagger mt-5 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-5">
              <MagneticButton
                onClick={onExploreRecipes}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#F28C45] px-5.5 py-3 text-[13.5px] font-semibold text-[#F8F1E7] shadow-[0_12px_30px_rgba(242,140,69,0.34)] transition-colors duration-200 hover:bg-[#f59a5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E7] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-[14.5px]"
              >
                <span>Explore Recipes</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </MagneticButton>

              <MagneticButton
                onClick={onWatchIntro}
                aria-label={isTourPlaying ? 'Pause cinematic hero tour' : 'Play cinematic hero tour'}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full py-2 pr-2 text-[14.5px] font-medium text-[#F8F1E7]/92 transition-colors duration-200 hover:text-[#F28C45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45]"
              >
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-200 ${
                    isTourPlaying
                      ? 'border-[#F28C45] bg-[#F28C45]/25 text-[#F28C45] shadow-[0_0_20px_rgba(242,140,69,0.4)]'
                      : 'border-[#F8F1E7]/45 bg-[#292624]/35 group-hover:border-[#F28C45] group-hover:bg-[#F28C45]/15'
                  }`}
                >
                  {isTourPlaying ? (
                    <Pause className="h-3.5 w-3.5 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  )}
                </span>
                <span>{isTourPlaying ? 'Pause Tour' : 'Play Tour'}</span>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Stage 4 Final Dish Reveal Copy */}
        <div
          ref={finalGroupRef}
          style={{ opacity: 0, transform: 'translateY(28px)' }}
          className="pointer-events-none absolute inset-x-0 top-24 px-5 sm:top-28 sm:px-10 md:top-1/2 md:-translate-y-1/2 lg:inset-x-auto lg:left-16 lg:max-w-[540px] lg:px-0 xl:left-24 will-change-transform"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#F28C45]">
            Final Dish
          </p>
          <h2 className="font-editorial text-[2.4rem] font-bold leading-[1.08] tracking-[-0.02em] text-[#F8F1E7] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)] sm:text-[3.2rem] lg:text-[3.85rem]">
            Every Flavor <br className="hidden sm:block" />
            Tells a <span className="italic text-[#F28C45]">Story</span>
          </h2>
          <p className="mt-4 max-w-[400px] text-[15px] leading-[1.65] text-[#F8F1E7]/82">
            From sunlit pantry staples to a steaming skillet at the table — cook
            slowly, savor deeply, and share generously.
          </p>
          <div className="pointer-events-auto mt-7">
            <MagneticButton
              onClick={onExploreRecipes}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#F28C45] px-7 py-3.5 text-[14.5px] font-semibold text-[#F8F1E7] shadow-[0_12px_32px_rgba(242,140,69,0.38)] transition-colors duration-200 hover:bg-[#f59a5a] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E7]"
            >
              <span>Explore Recipes</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  )
}
