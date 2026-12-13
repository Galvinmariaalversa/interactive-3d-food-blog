import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, BookOpen } from 'lucide-react'
import { STORIES } from '../../../data/stories'
import { StoryArticle } from '../../stories/StoryArticle'
import { FloatingIngredient } from '../../shared/FloatingIngredient'

gsap.registerPlugin(ScrollTrigger)

export function StoriesSection({ reducedMotion = false }) {
  const sectionRef = useRef(null)
  const [activeStory, setActiveStory] = useState(null)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from('.stories-header-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })

      // Alternating editorial story rows with clip-path reveal & subtle zoom parallax
      gsap.utils.toArray('.story-row').forEach((row) => {
        const media = row.querySelector('.story-media-mask')
        const img = row.querySelector('.story-media-img')
        const texts = row.querySelectorAll('.story-text-reveal')

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(12% 0% 12% 0% round 24px)', opacity: 0.4 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 24px)',
              opacity: 1,
              duration: 1.0,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 80%',
                once: true,
              },
            }
          )
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -4 },
            {
              scale: 1.0,
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.1,
              },
            }
          )
        }

        if (texts.length) {
          gsap.from(texts, {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 76%',
              once: true,
            },
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="stories"
      ref={sectionRef}
      aria-labelledby="stories-heading"
      className="relative z-30 overflow-hidden bg-[#2D241E] px-6 py-24 sm:px-10 md:py-32 lg:px-16 xl:px-24"
    >
      {/* Subtle warm top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            'radial-gradient(ellipse 68% 50% at 50% 0%, rgba(242,140,69,0.09) 0%, rgba(45,36,30,0) 70%)',
        }}
      />

      {/* Interactive floating ingredients */}
      <FloatingIngredient
        src="/assets/images/tomato-whole.webp"
        speed={-80}
        rotate={-20}
        drift="b"
        reducedMotion={reducedMotion}
        className="absolute right-4 top-16 w-12 opacity-35 sm:w-16 lg:right-8 lg:top-24 lg:w-20 lg:opacity-45"
      />
      <FloatingIngredient
        src="/assets/images/basil-1.webp"
        speed={-68}
        rotate={24}
        drift="a"
        reducedMotion={reducedMotion}
        className="absolute left-3 top-[32%] hidden w-20 opacity-40 md:block lg:left-6 lg:w-24"
      />
      <FloatingIngredient
        src="/assets/images/tomato-half-2.webp"
        speed={-76}
        rotate={-28}
        drift="b"
        reducedMotion={reducedMotion}
        className="absolute right-4 top-[62%] hidden w-16 opacity-40 md:block lg:right-10 lg:w-20"
      />
      <FloatingIngredient
        src="/assets/images/basil-2.webp"
        speed={-65}
        rotate={20}
        drift="a"
        reducedMotion={reducedMotion}
        className="absolute bottom-20 left-4 w-16 opacity-35 sm:w-20 lg:bottom-40 lg:left-8 lg:w-28 lg:opacity-45"
      />

      <div className="relative mx-auto max-w-[1380px]">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="stories-header-reveal text-[11px] font-medium uppercase tracking-[0.26em] text-[#F28C45]">
            Editorial Journal
          </p>
          <h2
            id="stories-heading"
            className="stories-header-reveal mt-3 font-editorial text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-[#F8F1E7] sm:text-5xl lg:text-[3.5rem]"
          >
            Every Flavor Has a{' '}
            <span className="italic text-[#F28C45]">Story</span>
          </h2>
          <p className="stories-header-reveal mt-4 text-base leading-relaxed text-[#DCC8AD]/82">
            Explore the people, places, and traditions behind the food we love.
          </p>
        </div>

        {/* Alternating Editorial Stories */}
        <div className="mt-20 space-y-24 lg:space-y-28">
          {STORIES.map((story, idx) => {
            const reversed = idx % 2 === 1
            return (
              <article
                key={story.id}
                className="story-row grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
              >
                {/* Cinematic Image */}
                <div
                  className={`story-media-mask relative overflow-hidden rounded-3xl border border-[#F8F1E7]/10 bg-[#1e1815] shadow-[0_24px_60px_rgba(0,0,0,0.36)] lg:col-span-7 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.alt}
                      loading="lazy"
                      decoding="async"
                      className="story-media-img h-full w-full object-cover will-change-transform"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241C17]/50 via-transparent to-transparent" />
                </div>

                {/* Editorial Text */}
                <div
                  className={`lg:col-span-5 ${
                    reversed ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="story-text-reveal flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F28C45]">
                    <span>0{idx + 1}</span>
                    <span className="h-[1px] w-6 bg-[#F28C45]/55" />
                    <span>{story.category}</span>
                  </div>

                  <h3 className="story-text-reveal mt-4 font-editorial text-3xl font-bold leading-[1.14] tracking-[-0.015em] text-[#F8F1E7] sm:text-[2.2rem]">
                    {story.title}
                  </h3>

                  <p className="story-text-reveal mt-4 text-[15.5px] leading-[1.75] text-[#F8F1E7]/76">
                    {story.excerpt}
                  </p>

                  <div className="story-text-reveal mt-6 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => setActiveStory(story)}
                      className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#F28C45]/55 bg-[#F28C45]/10 px-6 py-3 text-sm font-semibold text-[#F8F1E7] transition-all duration-200 hover:bg-[#F28C45] hover:shadow-[0_10px_26px_rgba(242,140,69,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45]"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DCC8AD]/75">
                      <BookOpen className="h-3.5 w-3.5 text-[#72913A]" />
                      {story.readTime}
                    </span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Editorial Article Modal */}
      {(() => {
        const idx = activeStory ? STORIES.findIndex((s) => s.id === activeStory.id) : -1
        const nextStory = idx >= 0 ? STORIES[(idx + 1) % STORIES.length] : null
        return (
          <StoryArticle
            story={activeStory}
            onClose={() => setActiveStory(null)}
            onNextStory={nextStory ? () => setActiveStory(nextStory) : undefined}
            nextStoryTitle={nextStory?.title}
          />
        )
      })()}
    </section>
  )
}
