import { Check } from 'lucide-react'

export function CookingTechnique({ technique, activeStep, onSelectStep }) {
  const progressPct = ((activeStep + 1) / technique.steps.length) * 100

  return (
    <div className="mt-8 space-y-5">
      {/* Technique summary */}
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#72913A]">
          {technique.category}
        </p>
        <p className="font-editorial text-xl italic text-[#DCC8AD]">
          &ldquo;{technique.tagline}&rdquo;
        </p>
      </div>

      {/* Animated step progress bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-medium text-[#F8F1E7]/65">
          <span>
            Step {activeStep + 1} of {technique.steps.length}
          </span>
          <span className="tabular-nums text-[#F28C45]">{Math.round(progressPct)}%</span>
        </div>
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#F8F1E7]/12">
          <div
            className="h-full rounded-full bg-[#F28C45] transition-all duration-500 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Interactive step list */}
      <ol className="space-y-3">
        {technique.steps.map((step, idx) => {
          const isActive = idx === activeStep
          const isCompleted = idx < activeStep
          return (
            <li key={step.label}>
              <button
                type="button"
                onClick={() => onSelectStep?.(idx)}
                className={`flex w-full cursor-pointer items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45] ${
                  isActive
                    ? 'border-[#F28C45]/55 bg-[#30251F]/80 shadow-[0_12px_30px_rgba(0,0,0,0.28)]'
                    : 'border-[#F8F1E7]/10 bg-[#26211D]/55 hover:border-[#F8F1E7]/25'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    isActive
                      ? 'bg-[#F28C45] text-[#F8F1E7]'
                      : isCompleted
                        ? 'bg-[#72913A]/25 text-[#9DBE60]'
                        : 'border border-[#F8F1E7]/25 text-[#F8F1E7]/70'
                  }`}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : idx + 1}
                </span>
                <div className="space-y-1">
                  <p
                    className={`text-sm font-semibold transition-colors ${
                      isActive ? 'text-[#F8F1E7]' : 'text-[#F8F1E7]/85'
                    }`}
                  >
                    {step.label}
                  </p>
                  <p
                    className={`text-sm leading-relaxed transition-all duration-300 ${
                      isActive ? 'text-[#DCC8AD]/90' : 'text-[#F8F1E7]/58'
                    }`}
                  >
                    {step.detail}
                  </p>
                </div>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
