import { useEffect, useState } from 'react'
import { X, Search, Mail, Check, Play, Clock, Flame } from 'lucide-react'

const SAMPLE_RECIPES = [
  {
    title: 'Sunlit Cherry Tomato Spaghetti',
    category: 'Pasta',
    time: '20 min',
    level: 'Easy',
  },
  {
    title: 'Brown-Butter Basil Gnocchi',
    category: 'Comfort',
    time: '30 min',
    level: 'Medium',
  },
  {
    title: 'Charred Garlic & Chili Oil Noodles',
    category: 'Quick Dinner',
    time: '15 min',
    level: 'Easy',
  },
  {
    title: 'Aged Parmigiano Risotto',
    category: 'Classic',
    time: '35 min',
    level: 'Medium',
  },
]

export function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const filtered = SAMPLE_RECIPES.filter(
    (r) =>
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.category.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search recipes"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#181513]/75 px-4 pt-24 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="editorial-glass w-full max-w-xl rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#F8F1E7]/12 pb-4">
          <Search className="h-5 w-5 text-[#F28C45]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pasta, basil, garlic recipes..."
            className="w-full bg-transparent text-base text-[#F8F1E7] placeholder:text-[#F8F1E7]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-full p-1.5 text-[#F8F1E7]/70 hover:bg-[#F8F1E7]/10 hover:text-[#F8F1E7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8F1E7]/50">
            Featured Kitchen Index
          </p>
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#F8F1E7]/55">
              No recipes matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={onClose}
                className="flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left transition-colors hover:bg-[#F8F1E7]/8"
              >
                <div>
                  <p className="font-editorial text-base font-semibold text-[#F8F1E7]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#F8F1E7]/55">{item.category}</p>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#F8F1E7]/65">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#F28C45]" />
                    {item.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5 text-[#72913A]" />
                    {item.level}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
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
