import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Search, Mail, Check, Play, Clock, Flame, BookOpen, ArrowUpRight } from 'lucide-react'
import { RECIPES } from '../../data/recipes'
import { STORIES } from '../../data/stories'

export function SearchOverlay({ open, onClose, onSelectRecipe, onSelectStory }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const trimmed = query.trim().toLowerCase()

  const results = useMemo(() => {
    if (!trimmed) return { recipes: [], stories: [] }
    const recipes = RECIPES.filter(
      (r) =>
        r.title.toLowerCase().includes(trimmed) ||
        r.category.toLowerCase().includes(trimmed) ||
        r.subtitle.toLowerCase().includes(trimmed) ||
        (r.tags || []).some((t) => t.toLowerCase().includes(trimmed))
    )
    const stories = STORIES.filter(
      (s) =>
        s.title.toLowerCase().includes(trimmed) ||
        s.category.toLowerCase().includes(trimmed) ||
        s.excerpt.toLowerCase().includes(trimmed)
    )
    return { recipes, stories }
  }, [trimmed])

  if (!open) return null

  const totalMatches = results.recipes.length + results.stories.length

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search recipes and stories"
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#181513]/78 px-4 pt-24 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="editorial-glass w-full max-w-xl overflow-hidden rounded-2xl p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Always show only the clean search input until user types */}
        <div className="flex items-center gap-3">
          <Search className="h-5 w-5 shrink-0 text-[#F28C45]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes or stories..."
            aria-label="Search recipes or stories"
            className="w-full bg-transparent text-base text-[#F8F1E7] placeholder:text-[#F8F1E7]/45 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="shrink-0 cursor-pointer rounded-full px-2 py-1 text-[11px] font-medium text-[#DCC8AD]/70 transition-colors hover:bg-[#F8F1E7]/10 hover:text-[#F8F1E7]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="shrink-0 cursor-pointer rounded-full p-1.5 text-[#F8F1E7]/70 transition-colors hover:bg-[#F8F1E7]/10 hover:text-[#F8F1E7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results appear ONLY once the user actually searches */}
        {trimmed.length > 0 && (
          <div className="mt-4 max-h-[60vh] space-y-4 overflow-y-auto overscroll-contain border-t border-[#F8F1E7]/12 pt-4">
            {totalMatches === 0 ? (
              <p className="py-6 text-center text-sm text-[#F8F1E7]/58">
                No recipes or stories matched &ldquo;{query.trim()}&rdquo;.
              </p>
            ) : (
              <>
                {results.recipes.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F28C45]">
                      Recipes ({results.recipes.length})
                    </p>
                    {results.recipes.map((recipe) => (
                      <button
                        key={recipe.id}
                        type="button"
                        onClick={() => {
                          onClose()
                          onSelectRecipe?.(recipe)
                        }}
                        className="group flex w-full cursor-pointer items-center gap-3.5 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-[#F8F1E7]/8"
                      >
                        <img
                          src={recipe.image}
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-editorial text-base font-semibold text-[#F8F1E7] group-hover:text-[#F28C45]">
                            {recipe.title}
                          </p>
                          <div className="mt-0.5 flex items-center gap-3 text-xs text-[#F8F1E7]/58">
                            <span>{recipe.category}</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3 text-[#F28C45]" />
                              {recipe.duration}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Flame className="h-3 w-3 text-[#72913A]" />
                              {recipe.difficulty}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F8F1E7]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F28C45]" />
                      </button>
                    ))}
                  </div>
                )}

                {results.stories.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#72913A]">
                      Stories ({results.stories.length})
                    </p>
                    {results.stories.map((story) => (
                      <button
                        key={story.id}
                        type="button"
                        onClick={() => {
                          onClose()
                          onSelectStory?.(story)
                        }}
                        className="group flex w-full cursor-pointer items-center gap-3.5 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-[#F8F1E7]/8"
                      >
                        <img
                          src={story.image}
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-editorial text-base font-semibold text-[#F8F1E7] group-hover:text-[#F28C45]">
                            {story.title}
                          </p>
                          <div className="mt-0.5 flex items-center gap-3 text-xs text-[#F8F1E7]/58">
                            <span>{story.category}</span>
                            <span className="inline-flex items-center gap-1">
                              <BookOpen className="h-3 w-3 text-[#72913A]" />
                              {story.readTime}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#F8F1E7]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F28C45]" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

export function SubscribeModal({ open, onClose }) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Subscribe to FoodBlog"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181513]/75 px-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="editorial-glass relative w-full max-w-md rounded-2xl p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close subscribe dialog"
          className="absolute right-4 top-4 rounded-full p-1.5 text-[#F8F1E7]/65 hover:bg-[#F8F1E7]/10 hover:text-[#F8F1E7]"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#72913A]/20 text-[#72913A]">
              <Check className="h-6 w-6" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-[#F8F1E7]">
              Welcome to the Table
            </h3>
            <p className="mt-2 text-sm text-[#F8F1E7]/72">
              You&rsquo;re subscribed to weekly recipes, kitchen notes, and
              seasonal food stories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false)
                setEmail('')
                onClose()
              }}
              className="mt-6 rounded-full bg-[#F28C45] px-6 py-2.5 text-sm font-semibold text-[#F8F1E7] hover:bg-[#f59a5a]"
            >
              Back to Hero
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F28C45]">
              Sunday Letter
            </p>
            <h3 className="mt-2 font-editorial text-2xl font-bold text-[#F8F1E7]">
              Fresh Flavors, Every Week
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#F8F1E7]/72">
              Join curious home cooks receiving one thoughtful recipe and
              kitchen story each Sunday morning.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div className="flex items-center gap-2.5 rounded-full border border-[#F8F1E7]/18 bg-[#1f1b19]/70 px-4 py-2.5 focus-within:border-[#F28C45]">
                <Mail className="h-4 w-4 text-[#F8F1E7]/50" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@kitchen.com"
                  className="w-full bg-transparent text-sm text-[#F8F1E7] placeholder:text-[#F8F1E7]/40 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#F28C45] px-5 py-2.5 text-sm font-semibold text-[#F8F1E7] shadow-[0_8px_24px_rgba(242,140,69,0.28)] transition-colors hover:bg-[#f59a5a]"
              >
                Subscribe Free
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export function WatchIntroModal({ open, onClose, onJumpToStage }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="FoodBlog Intro Reel"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181513]/82 px-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="editorial-glass relative w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close intro modal"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#292624]/80 text-[#F8F1E7] backdrop-blur hover:bg-[#F28C45]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-video w-full overflow-hidden bg-[#1e1a18]">
          <img
            src="/assets/images/reference-fallback.jpg"
            alt="FoodBlog cinematic kitchen preview"
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1614] via-[#1a1614]/35 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F28C45] text-[#F8F1E7] shadow-[0_0_40px_rgba(242,140,69,0.5)]">
              <Play className="ml-1 h-7 w-7 fill-current" />
            </span>
            <h3 className="font-editorial text-2xl font-bold text-[#F8F1E7] sm:text-3xl">
              Scroll Through the Story
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#F8F1E7]/78">
              Experience the full 4-stage interactive skillet reveal directly in
              real-time 3D right on this page.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose()
                onJumpToStage?.(1)
              }}
              className="mt-5 cursor-pointer rounded-full bg-[#F8F1E7] px-6 py-2.5 text-sm font-semibold text-[#292624] transition-transform hover:scale-105"
            >
              Launch Stage 2 Reveal
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
