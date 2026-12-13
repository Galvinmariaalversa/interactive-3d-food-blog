import { useRef, useState } from 'react'
import {
  Clock,
  ChefHat,
  ArrowUpRight,
  Users,
  Flame,
  Heart,
  Check,
  ListChecks,
  Utensils,
} from 'lucide-react'

/**
 * Interactive recipe card with gentle cursor-driven 3D tilt (disabled on touch/reduced motion)
 * and smooth image zoom on hover. When `featured` is true, displays an editorial snapshot
 * with interactive Ingredients/Steps tabs, checkable preview items, and a save toggle.
 */
export function RecipeCard({
  recipe,
  onSelect,
  featured = false,
  reducedMotion = false,
  isSaved = false,
  onToggleSave,
}) {
  const cardRef = useRef(null)
  const [activeTab, setActiveTab] = useState('ingredients')
  const [checkedPreview, setCheckedPreview] = useState({})
  const [localSaved, setLocalSaved] = useState(false)
  const saved = onToggleSave ? isSaved : localSaved

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    cardRef.current.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 5.5).toFixed(2)}deg) translateY(-4px)`
  }

  const handlePointerLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform =
      'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
  }

  const togglePreviewItem = (e, idx) => {
    e.stopPropagation()
    setCheckedPreview((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }))
  }

  const previewIngredients = recipe.ingredients?.slice(0, 4) || []
  const extraIngredientsCount = Math.max(
    0,
    (recipe.ingredients?.length || 0) - previewIngredients.length
  )
  const previewSteps = recipe.instructions?.slice(0, 3) || []

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={() => onSelect?.(recipe)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect?.(recipe)
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View recipe: ${recipe.title}`}
      style={{
        transition:
          'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease',
      }}
      className={`recipe-card group cursor-pointer overflow-hidden rounded-2xl border border-[#F8F1E7]/10 bg-[#30251F]/55 shadow-[0_18px_42px_rgba(0,0,0,0.28)] hover:border-[#F28C45]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45] will-change-transform ${
        featured ? 'grid lg:grid-cols-[1.08fr_1fr]' : 'flex w-full flex-col'
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-[#1e1a18] ${
          featured
            ? 'aspect-[16/11] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[460px]'
            : 'aspect-[4/3]'
        }`}
      >
        <img
          src={recipe.image}
          alt={recipe.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211C19]/82 via-[#211C19]/12 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-[#F8F1E7]/20 bg-[#292624]/82 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F28C45] backdrop-blur-sm">
          {featured ? 'Featured Dish' : recipe.category}
        </span>

        {/* Save toggle badge on image corner */}
        <button
          type="button"
          aria-label={saved ? `Remove ${recipe.title} from saved` : `Save ${recipe.title}`}
          aria-pressed={saved}
          onClick={(e) => {
            e.stopPropagation()
            if (onToggleSave) {
              onToggleSave(recipe.id)
            } else {
              setLocalSaved((s) => !s)
            }
          }}
          className={`absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 ${
            saved
              ? 'border-[#F28C45] bg-[#F28C45] text-[#F8F1E7] shadow-[0_0_16px_rgba(242,140,69,0.5)]'
              : 'border-[#F8F1E7]/20 bg-[#292624]/75 text-[#F8F1E7]/85 hover:border-[#F28C45]/60 hover:text-[#F28C45]'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col justify-between ${
          featured ? 'p-5 sm:p-8 lg:p-9' : 'p-5 sm:p-6'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-3.5 text-xs font-medium text-[#DCC8AD]/80">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#F28C45]" />
              {recipe.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ChefHat className="h-3.5 w-3.5 text-[#72913A]" />
              {recipe.difficulty}
            </span>
            {featured && (
              <span className="rounded-full bg-[#72913A]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#9DBE60]">
                {recipe.category}
              </span>
            )}
          </div>

          <h3
            className={`mt-3 font-editorial font-bold tracking-tight text-[#F8F1E7] transition-colors duration-200 group-hover:text-[#F28C45] ${
              featured
                ? 'text-[1.85rem] sm:text-[2.35rem] leading-[1.12]'
                : 'text-xl sm:text-[1.35rem] leading-snug'
            }`}
          >
            {recipe.title}
          </h3>
          <p
            className={`mt-2 leading-relaxed text-[#F8F1E7]/76 ${
              featured ? 'text-[15px] max-w-lg' : 'text-sm'
            }`}
          >
            {recipe.subtitle}
          </p>

          {/* Rich interactive preview panel inside Featured Dish card */}
          {featured && (
            <div className="mt-5 space-y-4">
              {/* Quick stat tiles */}
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                <div className="rounded-xl border border-[#F8F1E7]/10 bg-[#241F1C]/65 px-2.5 py-2 sm:px-3 sm:py-2.5">
                  <p className="flex items-center gap-1 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DCC8AD]/65">
                    <Clock className="h-3 w-3 shrink-0 text-[#F28C45]" />
                    Time
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#F8F1E7]">
                    {recipe.duration}
                  </p>
                </div>
                <div className="rounded-xl border border-[#F8F1E7]/10 bg-[#241F1C]/65 px-2.5 py-2 sm:px-3 sm:py-2.5">
                  <p className="flex items-center gap-1 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DCC8AD]/65">
                    <Users className="h-3 w-3 shrink-0 text-[#72913A]" />
                    Yield
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#F8F1E7]">
                    {recipe.servings} plates
                  </p>
                </div>
                <div className="rounded-xl border border-[#F8F1E7]/10 bg-[#241F1C]/65 px-2.5 py-2 sm:px-3 sm:py-2.5">
                  <p className="flex items-center gap-1 text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DCC8AD]/65">
                    <Flame className="h-3 w-3 shrink-0 text-[#F28C45]" />
                    Style
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#F8F1E7]">
                    Skillet
                  </p>
                </div>
              </div>

              {/* Interactive Ingredients / Quick Steps tab switcher */}
              <div>
                <div
                  role="tablist"
                  aria-label="Featured recipe preview"
                  className="inline-flex rounded-full border border-[#F8F1E7]/12 bg-[#211C19]/80 p-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'ingredients'}
                    onClick={(e) => {
                      e.stopPropagation()
                      setActiveTab('ingredients')
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      activeTab === 'ingredients'
                        ? 'bg-[#F28C45] text-[#F8F1E7] shadow-sm'
                        : 'text-[#F8F1E7]/65 hover:text-[#F8F1E7]'
                    }`}
                  >
                    <ListChecks className="h-3.5 w-3.5" />
                    Ingredients
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'steps'}
                    onClick={(e) => {
                      e.stopPropagation()
                      setActiveTab('steps')
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      activeTab === 'steps'
                        ? 'bg-[#F28C45] text-[#F8F1E7] shadow-sm'
                        : 'text-[#F8F1E7]/65 hover:text-[#F8F1E7]'
                    }`}
                  >
                    <Utensils className="h-3.5 w-3.5" />
                    Quick Steps
                  </button>
                </div>

                {activeTab === 'ingredients' ? (
                  <ul className="mt-3 space-y-1.5">
                    {previewIngredients.map((item, idx) => {
                      const done = Boolean(checkedPreview[idx])
                      return (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={(e) => togglePreviewItem(e, idx)}
                            className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-1.5 text-left text-[13px] transition-colors ${
                              done
                                ? 'border-[#72913A]/40 bg-[#72913A]/12 text-[#F8F1E7]/50 line-through'
                                : 'border-[#F8F1E7]/8 bg-[#241F1C]/50 text-[#F8F1E7]/85 hover:border-[#F28C45]/40'
                            }`}
                          >
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                                done
                                  ? 'border-[#72913A] bg-[#72913A] text-[#1f1b18]'
                                  : 'border-[#F8F1E7]/30'
                              }`}
                            >
                              {done && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                            </span>
                            <span className="leading-snug sm:truncate">{item}</span>
                          </button>
                        </li>
                      )
                    })}
                    {extraIngredientsCount > 0 && (
                      <li className="pl-1 pt-0.5 text-[11.5px] font-medium text-[#DCC8AD]/62">
                        + {extraIngredientsCount} more ingredients inside full recipe
                      </li>
                    )}
                  </ul>
                ) : (
                  <ol className="mt-3 space-y-2">
                    {previewSteps.map((step, idx) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 rounded-lg border border-[#F8F1E7]/8 bg-[#241F1C]/50 px-3 py-2 text-[12.5px] leading-snug text-[#F8F1E7]/82"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F28C45]/18 text-[10.5px] font-bold text-[#F28C45]">
                          {idx + 1}
                        </span>
                        <span className="line-clamp-2">{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer CTA */}
        <div
          className={`flex flex-wrap items-center justify-between gap-3 border-t border-[#F8F1E7]/10 ${
            featured ? 'mt-5 pt-4 sm:mt-6' : 'mt-6 pt-4'
          }`}
        >
          {featured ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onSelect?.(recipe)
              }}
              className="group/btn inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F28C45] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F1E7] shadow-[0_8px_22px_rgba(242,140,69,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#f59a5a] sm:w-auto sm:py-2.5"
            >
              <span>Open Full Recipe</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F1E7] transition-colors group-hover:text-[#F28C45]">
              <span>View Recipe</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          )}
          <span className="text-[11px] text-[#F8F1E7]/52">
            Serves {recipe.servings}
          </span>
        </div>
      </div>
    </article>
  )
}
