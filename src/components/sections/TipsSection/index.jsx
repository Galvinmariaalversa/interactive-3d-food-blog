import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { COOKING_TECHNIQUES } from '../../../data/tips'
import { CookingTechnique } from '../../tips/CookingTechnique'
import { FloatingIngredient } from '../../shared/FloatingIngredient'

gsap.registerPlugin(ScrollTrigger)

const ACCENT_IMAGES = {
  spaghetti: '/assets/images/spaghetti-swirl.webp',
  basil: '/assets/images/basil-1.webp',
  tomato: '/assets/images/tomato-half-2.webp',
  parmesan: '/assets/images/parmesan-wedge.webp',
}

export function TipsSection({ reducedMotion = false }) {
  const sectionRef = useRef(null)
  const [activeId, setActiveId] = useState(COOKING_TECHNIQUES[0].id)
  const [activeStep, setActiveStep] = useState(0)

  const technique =
    COOKING_TECHNIQUES.find((item) => item.id === activeId) || COOKING_TECHNIQUES[0]

  const handleSelectTechnique = (id) => {
    setActiveId(id)
    setActiveStep(0)
  }

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.tips-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="tips"
      ref={sectionRef}
      aria-labelledby="tips-heading"
      className="relative z-30 overflow-hidden bg-[#221E1B] px-6 py-24 sm:px-10 md:py-32 lg:px-16 xl:px-24"
    >
      {/* Interactive floating ingredients */}
      <FloatingIngredient
        src="/assets/images/basil-2.webp"
        speed={-60}
        rotate={-18}
        drift="a"
        reducedMotion={reducedMotion}
        className="absolute left-3 top-14 w-14 opacity-30 sm:w-18 lg:left-8 lg:w-24 lg:opacity-42"
      />
      <FloatingIngredient
        src="/assets/images/tomato-half-1.webp"
        speed={-75}
        rotate={22}
        drift="b"
        reducedMotion={reducedMotion}
        className="absolute right-4 top-20 hidden w-16 opacity-38 md:block lg:right-10 lg:w-20"
      />
      <FloatingIngredient
        src="/assets/images/pepper-grinder.webp"
        speed={-52}
        rotate={-5}
        drift="soft"
        reducedMotion={reducedMotion}
        className="absolute -right-2 bottom-16 hidden h-56 opacity-26 xl:block"
      />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Heading, technique selector, interactive step-by-step instructions */}
          <div className="lg:col-span-6">
            <p className="tips-reveal text-[11px] font-medium uppercase tracking-[0.26em] text-[#F28C45]">
              Practical Kitchen Craft
            </p>
            <h2
              id="tips-heading"
              className="tips-reveal mt-3 font-editorial text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-[#F8F1E7] sm:text-5xl"
            >
              Cook Smarter.{' '}
              <span className="italic text-[#F28C45]">Taste Better.</span>
            </h2>
            <p className="tips-reveal mt-4 max-w-xl text-base leading-relaxed text-[#F8F1E7]/74">
              Master the little techniques that make a big difference in your
              kitchen.
            </p>

            {/* Technique selector pills */}
            <div
              role="tablist"
              aria-label="Choose a cooking technique"
              className="tips-reveal mt-8 flex flex-wrap gap-2.5"
            >
              {COOKING_TECHNIQUES.map((item) => {
                const isActive = item.id === activeId
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => handleSelectTechnique(item.id)}
                    className={`cursor-pointer rounded-full border px-4 py-2 text-[12.5px] font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45] ${
                      isActive
                        ? 'border-[#F28C45] bg-[#F28C45] text-[#F8F1E7] shadow-[0_8px_20px_rgba(242,140,69,0.28)]'
                        : 'border-[#F8F1E7]/14 bg-[#30251F]/40 text-[#F8F1E7]/76 hover:border-[#F28C45]/50 hover:text-[#F8F1E7]'
                    }`}
                  >
                    {item.title}
                  </button>
                )
              })}
            </div>

            <CookingTechnique
              technique={technique}
              activeStep={activeStep}
              onSelectStep={setActiveStep}
            />
          </div>

          {/* Right column: Layered 2.5D cooking visualization with floating accent & lightweight steam */}
          <div className="tips-reveal lg:sticky lg:top-28 lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* Warm golden backlight halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-75 blur-2xl"
                style={{
                  background:
                    'radial-gradient(circle at 38% 35%, rgba(242,140,69,0.22) 0%, rgba(114,145,58,0.08) 52%, transparent 74%)',
                }}
              />

              {/* Main visual stage — photo cleanly separated from readable caption panel */}
              <div className="relative overflow-hidden rounded-3xl border border-[#F8F1E7]/12 bg-[#211B18] shadow-[0_28px_70px_rgba(0,0,0,0.48)]">
                <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#1a1613]">
                  <img
                    key={technique.id}
                    src={technique.visual}
                    alt={technique.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-all duration-700 ease-out"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#211B18] to-transparent" />

                  {/* Lightweight CSS steam wisps when technique involves heat */}
                  {technique.hasSteam && !reducedMotion && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center gap-6 opacity-50">
                      <span className="h-24 w-12 rounded-full bg-[#FFF5E8]/20 blur-xl animate-pulse" />
                      <span className="h-28 w-14 rounded-full bg-[#FFF5E8]/18 blur-xl animate-pulse [animation-delay:0.6s]" />
                      <span className="h-20 w-10 rounded-full bg-[#FFF5E8]/15 blur-xl animate-pulse [animation-delay:1.2s]" />
                    </div>
                  )}

                  {/* Active step pill neatly docked top-left over dark vignette */}
                  <span className="absolute left-4 top-4 rounded-full border border-[#F8F1E7]/20 bg-[#1a1613]/85 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F28C45] backdrop-blur-sm">
                    Step {activeStep + 1} / {technique.steps.length}
                  </span>
                </div>

                {/* High-contrast editorial caption panel BELOW the image */}
                <div className="border-t border-[#F8F1E7]/8 bg-[#211B18] p-5 sm:p-7">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#72913A]">
                    {technique.title}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-xl font-bold text-[#F8F1E7] sm:text-2xl">
                    {technique.steps[activeStep]?.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#DCC8AD]/92">
                    {technique.steps[activeStep]?.detail}
                  </p>
                </div>
              </div>

              {/* Floating layered ingredient accent */}
              <div className="pointer-events-none absolute -bottom-8 -right-6 hidden select-none sm:block ingredient-drift-a">
                <img
                  src={ACCENT_IMAGES[technique.accentLayer] || ACCENT_IMAGES.basil}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="w-28 drop-shadow-[0_18px_28px_rgba(0,0,0,0.48)] transition-transform duration-500 hover:scale-110 lg:w-32 pointer-events-auto cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
