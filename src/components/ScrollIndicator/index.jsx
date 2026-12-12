import { STAGES } from '../../animations/scrollTimeline'

export function ScrollIndicator({ activeStage = 0, progress = 0, onSelectStage }) {
  const showExplorePrompt = progress < 0.14

  return (
    <>
      {/* Right-side vertical 4-stage progress indicator */}
      <aside
        className="pointer-events-auto absolute right-2.5 top-[58%] z-30 -translate-y-1/2 sm:right-6 md:top-1/2 md:right-8"
        aria-label="Hero scroll stages"
      >
        <div className="relative flex flex-col items-center gap-3.5 py-1 md:gap-5">
          {/* Connecting thin vertical track */}
          <span
            aria-hidden="true"
            className="absolute bottom-2 top-2 w-[1px] bg-[#F8F1E7]/35"
          />
          {/* Active fill line */}
          <span
            aria-hidden="true"
            className="absolute top-2 w-[1.5px] origin-top bg-[#F28C45] transition-all duration-300"
            style={{
              height: `${Math.max(0, Math.min(100, progress * 100)) * 0.88}%`,
            }}
          />

          {STAGES.map((stage) => {
            const isActive = activeStage === stage.id
            return (
              <button
                key={stage.key}
                type="button"
                onClick={() => onSelectStage?.(stage)}
                aria-label={`Jump to ${stage.label}`}
                title={stage.label}
                className="group relative z-10 flex h-5 w-5 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45]"
              >
                {/* Outer orange ring on active dot matching reference */}
                <span
                  className={`absolute inset-0 rounded-full border transition-all duration-300 ${
                    isActive
                      ? 'scale-110 border-[#F28C45] bg-[#F28C45]/10 opacity-100'
                      : 'scale-75 border-transparent opacity-0 group-hover:scale-100 group-hover:border-[#F8F1E7]/40 group-hover:opacity-100'
                  }`}
                />
                {/* Inner dot */}
                <span
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'scale-105 bg-[#F28C45] shadow-[0_0_10px_rgba(242,140,69,0.75)]'
                      : 'bg-[#F8F1E7]/80 group-hover:bg-[#F8F1E7]'
                  }`}
                />

                {/* Hover tooltip */}
                <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-[#F8F1E7]/15 bg-[#292624]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F8F1E7] opacity-0 shadow-lg backdrop-blur-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 translate-x-1 hidden sm:inline-block">
                  {stage.label}
                </span>
              </button>
            )
          })}
        </div>
      </aside>

      {/* Bottom-center "Scroll to Explore" with curved horizon arc */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center pb-4 transition-all duration-500 ease-out sm:pb-5 ${
          showExplorePrompt
            ? 'translate-y-0 opacity-100'
            : 'translate-y-4 opacity-0'
        }`}
        aria-hidden={!showExplorePrompt}
      >
        <div className="relative flex flex-col items-center gap-2">
          <span className="text-[11px] font-medium tracking-[0.18em] text-[#F8F1E7]/90 sm:text-xs">
            Scroll to Explore
          </span>

          {/* Animated mouse outline */}
          <div className="flex h-7 w-[18px] items-start justify-center rounded-full border border-[#F8F1E7]/85 p-1">
            <span className="animate-scroll-wheel h-1.5 w-[2px] rounded-full bg-[#F8F1E7]" />
          </div>

          {/* Double downward chevrons in warm orange */}
          <div className="flex flex-col items-center -space-y-1.5 text-[#F28C45]">
            <svg
              className="animate-chevron-1 h-3 w-3"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.5 4.25L6 7.75L9.5 4.25" />
            </svg>
            <svg
              className="animate-chevron-2 h-3 w-3"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.5 4.25L6 7.75L9.5 4.25" />
            </svg>
          </div>
        </div>

        {/* Subtle curved horizon arc matching reference image */}
        <svg
          className="mt-1 h-10 w-[min(92vw,1180px)] text-[#F8F1E7]/35"
          viewBox="0 0 1200 60"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 58 Q600 -24 1200 58"
            stroke="url(#horizonGrad)"
            strokeWidth="1.1"
          />
          <defs>
            <linearGradient id="horizonGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F8F1E7" stopOpacity="0" />
              <stop offset="25%" stopColor="#F8F1E7" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#F28C45" stopOpacity="0.55" />
              <stop offset="75%" stopColor="#F8F1E7" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#F8F1E7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </>
  )
}
