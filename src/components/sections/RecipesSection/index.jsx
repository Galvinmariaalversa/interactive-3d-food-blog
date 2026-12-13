import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart } from 'lucide-react'
import { RECIPES, RECIPE_CATEGORIES } from '../../../data/recipes'
import { RecipeCard } from '../../recipes/RecipeCard'
import { RecipeDetails } from '../../recipes/RecipeDetails'
import { FloatingIngredient } from '../../shared/FloatingIngredient'

gsap.registerPlugin(ScrollTrigger)

const SAVED_STORAGE_KEY = 'foodblog_saved_recipes_v1'

export function RecipesSection({ reducedMotion = false }) {
  const sectionRef = useRef(null)
  const [activeCategory, setActiveCategory] = useState('All Recipes')
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [savedIds, setSavedIds] = useState(() => {
    if (typeof window === 'undefined') return []
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds])

  const handleToggleSave = (recipeId) => {
    setSavedIds((prev) =>
      prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]
    )
  }

  const filteredRecipes = useMemo(() => {
    if (activeCategory === 'Saved') {
      return RECIPES.filter((r) => savedIds.includes(r.id))
    }
    if (activeCategory === 'All Recipes') return RECIPES
    return RECIPES.filter(
      (r) => r.category === activeCategory || r.tags?.includes(activeCategory)
    )
  }, [activeCategory, savedIds])

  const featuredRecipe =
    activeCategory === 'All Recipes'
      ? filteredRecipes.find((r) => r.featured) || filteredRecipes[0]
      : null

  const gridRecipes = featuredRecipe
    ? filteredRecipes.filter((r) => r.id !== featuredRecipe.id)
    : filteredRecipes

  // Section scroll-triggered heading reveal
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.recipes-reveal', {
        y: 34,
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
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  // Refresh subtle stagger on category change
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.recipe-grid-item',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out', clearProps: 'transform' }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [activeCategory, reducedMotion])

  return (
    <section
      id="recipes"
      ref={sectionRef}
      aria-labelledby="recipes-heading"
      className="relative z-30 overflow-hidden bg-[#241F1C] px-6 pb-24 pt-12 sm:px-10 sm:pt-14 md:pb-28 md:pt-16 lg:px-16 xl:px-24"
    >
      {/* Interactive floating decorative ingredients (ambient drift + scroll parallax + hover/tap spin) */}
      <FloatingIngredient
        src="/assets/images/basil-1.webp"
        speed={-70}
        rotate={22}
        drift="a"
        reducedMotion={reducedMotion}
        className="absolute -right-4 top-14 w-16 opacity-40 sm:w-20 lg:-right-6 lg:top-20 lg:w-28 lg:opacity-55 xl:w-36"
      />
      <FloatingIngredient
        src="/assets/images/tomato-whole.webp"
        speed={-85}
        rotate={-26}
        drift="b"
        reducedMotion={reducedMotion}
        className="absolute left-3 top-[12%] w-12 opacity-35 sm:w-16 lg:left-6 lg:top-[46%] lg:w-20 lg:opacity-50"
      />
      <FloatingIngredient
        src="/assets/images/tomato-half-1.webp"
        speed={-62}
        rotate={18}
        drift="a"
        reducedMotion={reducedMotion}
        className="absolute right-4 top-[54%] hidden w-16 opacity-45 md:block lg:w-20"
      />
      <FloatingIngredient
        src="/assets/images/basil-3.webp"
        speed={-55}
        rotate={-18}
        drift="b"
        reducedMotion={reducedMotion}
        className="absolute bottom-14 right-6 w-14 opacity-35 sm:w-20 lg:bottom-24 lg:right-10 lg:w-24 lg:opacity-50"
      />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Section header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="recipes-reveal text-[11px] font-medium uppercase tracking-[0.26em] text-[#F28C45]">
              Seasonal Recipe Collection
            </p>
            <h2
              id="recipes-heading"
              className="recipes-reveal mt-3 font-editorial text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-[#F8F1E7] sm:text-5xl lg:text-[3.4rem]"
            >
              Discover Your Next{' '}
              <span className="italic text-[#F28C45]">Favorite Dish</span>
            </h2>
            <p className="recipes-reveal mt-4 max-w-xl text-base leading-relaxed text-[#F8F1E7]/74">
              From comforting classics to exciting new flavors, find recipes that
              bring joy to every meal.
            </p>
          </div>
          <p className="recipes-reveal text-xs font-medium uppercase tracking-[0.2em] text-[#DCC8AD]/65">
            {filteredRecipes.length}{' '}
            {filteredRecipes.length === 1 ? 'Recipe' : 'Recipes'} Available
          </p>
        </div>

        {/* Category Filter Pills (touch-friendly horizontal scroll on small screens) */}
        <div
          role="tablist"
          aria-label="Filter recipes by category"
          className="recipes-reveal mt-10 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap"
        >
          {RECIPE_CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 cursor-pointer rounded-full border px-5 py-2.5 text-[13px] font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45] ${
                  active
                    ? 'border-[#F28C45] bg-[#F28C45] text-[#F8F1E7] shadow-[0_8px_22px_rgba(242,140,69,0.3)]'
                    : 'border-[#F8F1E7]/14 bg-[#30251F]/40 text-[#F8F1E7]/78 hover:border-[#F28C45]/50 hover:text-[#F8F1E7]'
                }`}
              >
                {category}
              </button>
            )
          })}

          {/* Persistent Saved / Bookmarks filter tab */}
          <button
            role="tab"
            type="button"
            aria-selected={activeCategory === 'Saved'}
            onClick={() => setActiveCategory('Saved')}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45] ${
              activeCategory === 'Saved'
                ? 'border-[#F28C45] bg-[#F28C45] text-[#F8F1E7] shadow-[0_8px_22px_rgba(242,140,69,0.3)]'
                : 'border-[#F8F1E7]/14 bg-[#30251F]/40 text-[#F8F1E7]/78 hover:border-[#F28C45]/50 hover:text-[#F8F1E7]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${savedIds.length > 0 ? 'fill-current' : ''}`} />
            <span>Saved</span>
            {savedIds.length > 0 && (
              <span className="rounded-full bg-[#241F1C]/45 px-2 py-0.5 text-[11px] font-semibold tabular-nums">
                {savedIds.length}
              </span>
            )}
          </button>
        </div>

        {/* Featured Recipe Showcase */}
        {featuredRecipe && (
          <div className="recipes-reveal mt-12">
            <RecipeCard
              recipe={featuredRecipe}
              featured
              onSelect={setSelectedRecipe}
              reducedMotion={reducedMotion}
              isSaved={savedIds.includes(featuredRecipe.id)}
              onToggleSave={handleToggleSave}
            />
          </div>
        )}

        {/* Empty state when Saved tab has no bookmarked recipes yet */}
        {activeCategory === 'Saved' && filteredRecipes.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#F8F1E7]/10 bg-[#30251F]/35 px-6 py-16 text-center">
            <Heart className="mx-auto h-8 w-8 text-[#F28C45]/60" />
            <p className="mt-4 font-editorial text-2xl font-bold text-[#F8F1E7]">
              No saved recipes yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#DCC8AD]/75">
              Tap the heart icon on any dish to bookmark it here for easy access.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All Recipes')}
              className="mt-6 cursor-pointer rounded-full bg-[#F28C45] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F1E7] hover:bg-[#f59a5a]"
            >
              Browse All Recipes
            </button>
          </div>
        ) : (
          /* Responsive Recipe Grid */
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {gridRecipes.map((recipe) => (
              <div key={recipe.id} className="recipe-grid-item flex">
                <RecipeCard
                  recipe={recipe}
                  onSelect={setSelectedRecipe}
                  reducedMotion={reducedMotion}
                  isSaved={savedIds.includes(recipe.id)}
                  onToggleSave={handleToggleSave}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Recipe Details Modal */}
      <RecipeDetails
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />
    </section>
  )
}
