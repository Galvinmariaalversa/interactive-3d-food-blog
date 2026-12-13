import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Leaf, Flame, Sparkles, UtensilsCrossed, ChefHat, ArrowUp } from 'lucide-react'
import { NewsletterForm } from '../../shared/NewsletterForm'
import { FloatingIngredient } from '../../shared/FloatingIngredient'

gsap.registerPlugin(ScrollTrigger)

const PHILOSOPHY = [
  {
    icon: Leaf,
    title: 'Simple ingredients',
    text: 'Peak-season produce, pantry staples, and thoughtful sourcing over unnecessary complexity.',
  },
  {
    icon: Flame,
    title: 'Authentic flavors',
    text: 'Respecting classic techniques, slow caramelization, and honest seasoning in every pan.',
  },
  {
    icon: Sparkles,
    title: 'Creative cooking',
    text: 'Inviting curiosity — twisting familiar dishes with fresh herbs, texture, and bright acidity.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Shared experiences',
    text: 'Warm plates, unhurried conversation, and the quiet comfort of gathering around a table.',
  },
]

export function AboutSection({ reducedMotion = false }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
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
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative z-30 overflow-hidden bg-[#2B221B] px-6 pb-16 pt-24 sm:px-10 md:pt-32 lg:px-16 xl:px-24"
    >
      {/* Peaceful golden ambient conclusion glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 55% at 50% 25%, rgba(242,140,69,0.14) 0%, rgba(220,200,173,0.04) 45%, rgba(43,34,27,0) 75%)',
        }}
      />

      {/* Settled interactive decorative ingredients */}
      <FloatingIngredient
        src="/assets/images/basil-1.webp"
        speed={-48}
        rotate={16}
        drift="a"
        reducedMotion={reducedMotion}
        className="absolute right-6 top-16 w-14 opacity-30 sm:w-20 lg:right-14 lg:w-24 lg:opacity-42"
      />
      <FloatingIngredient
        src="/assets/images/tomato-whole.webp"
        speed={-58}
        rotate={-20}
        drift="b"
        reducedMotion={reducedMotion}
        className="absolute left-5 top-[42%] hidden w-16 opacity-35 md:block lg:left-10 lg:w-20"
      />
      <FloatingIngredient
        src="/assets/images/kitchen-cloth.webp"
        speed={-28}
        rotate={-4}
        drift="soft"
        reducedMotion={reducedMotion}
        className="absolute -left-16 bottom-28 hidden w-64 opacity-30 lg:block"
      />
      <FloatingIngredient
        src="/assets/images/parmesan-wedge.webp"
        speed={-34}
        rotate={5}
        drift="soft"
        reducedMotion={reducedMotion}
        className="absolute -right-8 bottom-36 hidden w-48 opacity-28 lg:block"
      />

      <div className="relative mx-auto max-w-[1380px]">
        {/* Editorial Intro & Table Visual */}
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="about-reveal text-[11px] font-medium uppercase tracking-[0.26em] text-[#F28C45]">
              Our Philosophy
            </p>
            <h2
              id="about-heading"
              className="about-reveal mt-3 font-editorial text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-[#F8F1E7] sm:text-5xl lg:text-[3.4rem]"
            >
              Made for the{' '}
              <span className="italic text-[#F28C45]">Love of Food</span>
            </h2>
            <p className="about-reveal mt-5 max-w-xl text-base leading-[1.78] text-[#DCC8AD]/90">
              FoodBlog celebrates the joy of cooking, discovering new flavors,
              and sharing meaningful moments around the table.
            </p>
            <p className="about-reveal mt-4 max-w-xl text-[15px] leading-[1.75] text-[#F8F1E7]/72">
              Every recipe, kitchen note, and story here starts with curiosity —
              how gentle heat unlocks garlic, why fresh basil belongs off the
              flame, and how honest meals bring people closer together.
            </p>
          </div>

          <div className="about-reveal lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#F8F1E7]/12 bg-[#1c1612] shadow-[0_26px_70px_rgba(0,0,0,0.45)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src="/assets/images/about-table.webp"
                  alt="Warm sunlit wooden kitchen counter prepared for a shared homemade meal"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B221B]/65 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* 4 Philosophy Pillars */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PHILOSOPHY.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="about-reveal rounded-2xl border border-[#F8F1E7]/10 bg-[#30251F]/50 p-6 transition-colors duration-250 hover:border-[#F28C45]/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F28C45]/14 text-[#F28C45]">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <h3 className="mt-4 font-editorial text-xl font-bold text-[#F8F1E7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F8F1E7]/68">
                  {item.text}
                </p>
              </div>
            )
          })}
        </div>

        {/* Community Invitation & Newsletter */}
        <div className="about-reveal mt-20 rounded-3xl border border-[#F8F1E7]/12 bg-[#231C17]/82 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.34)] sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#F28C45]">
                Pull Up a Chair
              </p>
              <h3 className="mt-2.5 font-editorial text-3xl font-bold text-[#F8F1E7] sm:text-4xl">
                Stay Curious in the Kitchen
              </h3>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#DCC8AD]/80 sm:text-[15px]">
                Preview our Sunday kitchen letter — seasonal recipes, practical
                technique guides, and thoughtful food stories.
              </p>
            </div>
            <div className="lg:col-span-6">
              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Refined Site Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-[#F8F1E7]/10 pt-8 text-xs text-[#F8F1E7]/55 sm:flex-row">
          <div className="flex items-center gap-2 text-[#F8F1E7]/85">
            <ChefHat className="h-5 w-5 text-[#F28C45]" strokeWidth={1.9} />
            <span className="font-sans-ui text-sm font-semibold tracking-tight">
              FoodBlog
            </span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6">
            <a href="#hero" className="transition-colors hover:text-[#F28C45]">
              Home
            </a>
            <a href="#recipes" className="transition-colors hover:text-[#F28C45]">
              Recipes
            </a>
            <a href="#stories" className="transition-colors hover:text-[#F28C45]">
              Stories
            </a>
            <a href="#tips" className="transition-colors hover:text-[#F28C45]">
              Tips
            </a>
            <a href="#about" className="transition-colors hover:text-[#F28C45]">
              About
            </a>
          </nav>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#F8F1E7]/16 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#DCC8AD] transition-colors hover:border-[#F28C45] hover:text-[#F28C45]"
            >
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              Back to Top
            </button>
            <p>© {new Date().getFullYear()} FoodBlog</p>
          </div>
        </footer>
      </div>
    </section>
  )
}
