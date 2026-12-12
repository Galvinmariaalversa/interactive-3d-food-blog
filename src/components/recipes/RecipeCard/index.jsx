import { useRef } from 'react'
import { Clock, ChefHat, ArrowUpRight } from 'lucide-react'

/**
 * Interactive recipe card with gentle cursor-driven 3D tilt (disabled on touch/reduced motion)
 * and smooth image zoom on hover.
 */
export function RecipeCard({
  recipe,
  onSelect,
  featured = false,
  reducedMotion = false,
}) {
  const cardRef = useRef(null)

  const handlePointerMove = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    cardRef.current.style.transform = `perspective(900px) rotateX(${(-y * 5.5).toFixed(2)}deg) rotateY(${(x * 6.5).toFixed(2)}deg) translateY(-4px)`
  }

  const handlePointerLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)'
  }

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
      style={{ transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease' }}
      className={`recipe-card group cursor-pointer overflow-hidden rounded-2xl border border-[#F8F1E7]/10 bg-[#30251F]/55 shadow-[0_18px_42px_rgba(0,0,0,0.28)] hover:border-[#F28C45]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45] will-change-transform ${
        featured ? 'grid lg:grid-cols-[1.15fr_1fr]' : 'flex flex-col'
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-[#1e1a18] ${
          featured ? 'aspect-[4/3] lg:aspect-auto lg:min-h-[380px]' : 'aspect-[4/3]'
        }`}
      >
        <img
          src={recipe.image}
          alt={recipe.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211C19]/80 via-[#211C19]/10 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full border border-[#F8F1E7]/20 bg-[#292624]/82 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F28C45] backdrop-blur-sm">
          {featured ? 'Featured Dish' : recipe.category}
        </span>
      </div>

      {/* Content */}
      <div className={`flex flex-1 flex-col justify-between ${featured ? 'p-7 sm:p-10' : 'p-6'}`}>
        <div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#DCC8AD]/80">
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
            className={`mt-4 font-editorial font-bold tracking-tight text-[#F8F1E7] transition-colors duration-200 group-hover:text-[#F28C45] ${
              featured ? 'text-3xl sm:text-4xl leading-[1.12]' : 'text-xl sm:text-[1.35rem] leading-snug'
            }`}
          >
            {recipe.title}
          </h3>
          <p
            className={`mt-2.5 leading-relaxed text-[#F8F1E7]/72 ${
              featured ? 'text-base max-w-md' : 'text-sm'
            }`}
          >
            {recipe.subtitle}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#F8F1E7]/10 pt-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F1E7] transition-colors group-hover:text-[#F28C45]">
            <span>View Recipe</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="text-[11px] text-[#F8F1E7]/48">Serves {recipe.servings}</span>
        </div>
      </div>
    </article>
  )
}
