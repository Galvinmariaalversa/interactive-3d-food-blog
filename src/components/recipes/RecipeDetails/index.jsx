import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Clock, ChefHat, Users, Check } from 'lucide-react'

export function RecipeDetails({ recipe, onClose }) {
  const closeBtnRef = useRef(null)
  const [checkedItems, setCheckedItems] = useState({})

  useEffect(() => {
    if (!recipe) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [recipe, onClose])

  if (!recipe) return null

  const toggleIngredient = (idx) => {
    setCheckedItems((prev) => ({
      ...prev,
      [`${recipe.id}-${idx}`]: !prev[`${recipe.id}-${idx}`],
    }))
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14110F]/86 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="editorial-scrollbar relative max-h-[90svh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-3xl border border-[#F8F1E7]/14 bg-[#26211E] shadow-[0_32px_80px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky close button — always reachable above navbar on desktop & mobile */}
        <div className="sticky top-0 z-30 flex justify-end p-3 -mb-14 pointer-events-none">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close recipe details"
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F8F1E7]/25 bg-[#1b1714]/90 text-[#F8F1E7] shadow-lg backdrop-blur transition-colors hover:border-[#F28C45] hover:bg-[#F28C45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Hero image header */}
        <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-[#1b1714]">
          <img
            src={recipe.image}
            alt={recipe.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#26211E] via-[#26211E]/35 to-transparent" />
          <div className="absolute bottom-6 left-6 right-16 sm:left-8">
            <span className="inline-block rounded-full bg-[#F28C45] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F8F1E7]">
              {recipe.category}
            </span>
            <h2
              id="recipe-modal-title"
              className="mt-3 font-editorial text-3xl font-bold leading-tight text-[#F8F1E7] sm:text-4xl"
            >
              {recipe.title}
            </h2>
          </div>
        </div>

        {/* Metadata bar */}
        <div className="flex flex-wrap items-center gap-6 border-b border-[#F8F1E7]/10 px-6 py-4 text-sm text-[#DCC8AD] sm:px-8">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#F28C45]" />
            <span>{recipe.duration}</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <ChefHat className="h-4 w-4 text-[#72913A]" />
            <span>{recipe.difficulty}</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4 text-[#F28C45]" />
            <span>Serves {recipe.servings}</span>
          </span>
        </div>

        {/* Body */}
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.95fr_1.25fr]">
          {/* Ingredients checklist */}
          <div>
            <h3 className="font-editorial text-xl font-bold text-[#F8F1E7]">
              Ingredients
            </h3>
            <p className="mt-1 text-xs text-[#F8F1E7]/50">Tap items to check them off</p>
            <ul className="mt-4 space-y-2.5">
              {recipe.ingredients.map((item, idx) => {
                const done = Boolean(checkedItems[`${recipe.id}-${idx}`])
                return (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => toggleIngredient(idx)}
                      className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors ${
                        done
                          ? 'border-[#72913A]/40 bg-[#72913A]/12 text-[#F8F1E7]/55 line-through'
                          : 'border-[#F8F1E7]/8 bg-[#30251F]/40 text-[#F8F1E7]/86 hover:border-[#F28C45]/40'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          done
                            ? 'border-[#72913A] bg-[#72913A] text-[#1f1b18]'
                            : 'border-[#F8F1E7]/35'
                        }`}
                      >
                        {done && <Check className="h-3 w-3" strokeWidth={3} />}
                      </span>
                      <span>{item}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Step-by-step instructions */}
          <div>
            <h3 className="font-editorial text-xl font-bold text-[#F8F1E7]">
              Preparation
            </h3>
            <ol className="mt-4 space-y-5">
              {recipe.instructions.map((step, idx) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#F28C45]/45 bg-[#F28C45]/12 text-xs font-bold text-[#F28C45]">
                    {idx + 1}
                  </span>
                  <p className="pt-0.5 text-sm leading-[1.7] text-[#F8F1E7]/82">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
