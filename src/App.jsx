import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { LoadingScreen } from './components/LoadingScreen'
import { SectionTransition } from './components/shared/SectionTransition'
import {
  SearchOverlay,
  SubscribeModal,
} from './components/Overlays'
import { RecipeDetails } from './components/recipes/RecipeDetails'
import { StoryArticle } from './components/stories/StoryArticle'
import { STORIES } from './data/stories'
import { usePrefersReducedMotion } from './hooks/useParallax'

// Code-split below-the-fold sections so mobile boots faster while keeping the live 3D hero immediate
const RecipesSection = lazy(() =>
  import('./components/sections/RecipesSection').then((m) => ({ default: m.RecipesSection }))
)
const StoriesSection = lazy(() =>
  import('./components/sections/StoriesSection').then((m) => ({ default: m.StoriesSection }))
)
const TipsSection = lazy(() =>
  import('./components/sections/TipsSection').then((m) => ({ default: m.TipsSection }))
)
const AboutSection = lazy(() =>
  import('./components/sections/AboutSection').then((m) => ({ default: m.AboutSection }))
)

const SECTION_IDS = ['hero', 'recipes', 'stories', 'tips', 'about']

export default function App() {
  const [activeSection, setActiveSection] = useState('hero')
  const [scrolledPastHero, setScrolledPastHero] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)
  const [sceneReady, setSceneReady] = useState(false)

  const [searchOpen, setSearchOpen] = useState(false)
  const [subscribeOpen, setSubscribeOpen] = useState(false)
  const [searchRecipe, setSearchRecipe] = useState(null)
  const [searchStory, setSearchStory] = useState(null)

  const scrollToStageRef = useRef(null)
  const scrollToSectionRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  // Safety fallback in case assets resolve instantaneously or progress events stall
  useEffect(() => {
    const fallbackTimer = window.setTimeout(() => {
      setLoadProgress(100)
      setSceneReady(true)
    }, 3500)
    return () => window.clearTimeout(fallbackTimer)
  }, [])

  // Lightweight scroll spy for active navbar link and subtle header backdrop after hero
  useEffect(() => {
    let ticking = false
    const updateActive = () => {
      const heroEl = document.getElementById('hero')
      const scrollY = window.scrollY
      const threshold = window.innerHeight * 0.35

      if (heroEl) {
        const heroBottom = heroEl.offsetTop + heroEl.offsetHeight - window.innerHeight * 0.35
        setScrolledPastHero(scrollY > heroBottom)
      }

      let current = 'hero'
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= threshold) {
          current = id
        }
      }
      setActiveSection(current)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(updateActive)
      }
    }

    updateActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const handleReady = useCallback(() => {
    setLoadProgress(100)
    setSceneReady(true)
  }, [])

  const handleNavigateSection = useCallback((sectionId) => {
    if (sectionId === 'hero') {
      scrollToStageRef.current?.(0)
    } else if (scrollToSectionRef.current) {
      scrollToSectionRef.current(sectionId)
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleExploreRecipes = useCallback(() => {
    handleNavigateSection('recipes')
  }, [handleNavigateSection])

  return (
    <main className="relative min-h-screen w-full bg-[#292624] text-[#F8F1E7]">
      <LoadingScreen progress={loadProgress} ready={sceneReady} />

      <Navbar
        activeSection={activeSection}
        scrolledPastHero={scrolledPastHero}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenSubscribe={() => setSubscribeOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      {/* Protected Existing 3D Hero Section (unchanged visual, camera & timeline) */}
      <Hero
        onExploreRecipes={handleExploreRecipes}
        onProgress={setLoadProgress}
        onReady={handleReady}
        scrollToStageRef={scrollToStageRef}
        scrollToSectionRef={scrollToSectionRef}
      />

      {/* Seamless Editorial Continuation Sections (lazy-loaded for faster mobile startup) */}
      <Suspense fallback={<div className="min-h-[360px] bg-[#241F1C]" />}>
        <SectionTransition from="#292624" to="#241F1C" accent />
        <RecipesSection reducedMotion={reducedMotion} />

        <SectionTransition from="#241F1C" to="#2D241E" accent />
        <StoriesSection reducedMotion={reducedMotion} />

        <SectionTransition from="#2D241E" to="#221E1B" accent />
        <TipsSection reducedMotion={reducedMotion} />

        <SectionTransition from="#221E1B" to="#2B221B" accent />
        <AboutSection reducedMotion={reducedMotion} />
      </Suspense>

      {/* Existing Lightweight Overlays */}
      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectRecipe={setSearchRecipe}
        onSelectStory={setSearchStory}
      />
      <SubscribeModal open={subscribeOpen} onClose={() => setSubscribeOpen(false)} />

      {/* Direct modals opened from Search results */}
      <RecipeDetails
        recipe={searchRecipe}
        onClose={() => setSearchRecipe(null)}
      />
      {(() => {
        const idx = searchStory ? STORIES.findIndex((s) => s.id === searchStory.id) : -1
        const nextStory = idx >= 0 ? STORIES[(idx + 1) % STORIES.length] : null
        return (
          <StoryArticle
            story={searchStory}
            onClose={() => setSearchStory(null)}
            onNextStory={nextStory ? () => setSearchStory(nextStory) : undefined}
            nextStoryTitle={nextStory?.title}
          />
        )
      })()}
    </main>
  )
}
