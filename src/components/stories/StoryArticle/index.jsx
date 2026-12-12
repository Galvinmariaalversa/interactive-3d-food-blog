import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X, BookOpen, Quote } from 'lucide-react'

export function StoryArticle({ story, onClose }) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!story) return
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
  }, [story, onClose])

  if (!story) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-article-title"
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#14110F]/86 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <article
        data-lenis-prevent
        className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-[#F8F1E7]/14 bg-[#26201C] shadow-[0_32px_85px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-30 flex justify-end p-3 -mb-14 pointer-events-none">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close story article"
            className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F8F1E7]/25 bg-[#1b1714]/90 text-[#F8F1E7] shadow-lg backdrop-blur transition-colors hover:border-[#F28C45] hover:bg-[#F28C45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E7]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1a1613]">
          <img
            src={story.image}
            alt={story.alt}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#26201C] via-[#26201C]/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-16 sm:left-10">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F28C45]">
              <span>{story.category}</span>
              <span className="h-1 w-1 rounded-full bg-[#DCC8AD]/60" />
              <span className="inline-flex items-center gap-1.5 text-[#DCC8AD]">
                <BookOpen className="h-3.5 w-3.5" />
                {story.readTime}
              </span>
            </div>
            <h2
              id="story-article-title"
              className="mt-3 font-editorial text-3xl font-bold leading-tight text-[#F8F1E7] sm:text-4xl"
            >
              {story.title}
            </h2>
          </div>
        </div>

        <div className="space-y-6 px-6 py-8 sm:px-10 sm:py-10">
          <p className="font-editorial text-xl italic leading-relaxed text-[#DCC8AD]">
            {story.excerpt}
          </p>

          <blockquote className="relative rounded-2xl border-l-2 border-[#F28C45] bg-[#30251F]/55 px-6 py-5">
            <Quote className="mb-2 h-5 w-5 text-[#F28C45]/75" />
            <p className="font-editorial text-lg font-medium text-[#F8F1E7]">
              &ldquo;{story.pullQuote}&rdquo;
            </p>
          </blockquote>

          <div className="space-y-5 text-[15.5px] leading-[1.82] text-[#F8F1E7]/82">
            {story.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="border-t border-[#F8F1E7]/10 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-[#F8F1E7]/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F1E7] transition-colors hover:border-[#F28C45] hover:bg-[#F28C45]"
            >
              Back to Stories
            </button>
          </div>
        </div>
      </article>
    </div>,
    document.body
  )
}
