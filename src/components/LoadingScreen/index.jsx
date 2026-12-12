import { useEffect, useState } from 'react'
import { ChefHat } from 'lucide-react'

export function LoadingScreen({ progress = 0, ready = false }) {
  const [hidden, setHidden] = useState(false)
  const displayPct = Math.min(100, Math.round(ready ? 100 : progress))

  useEffect(() => {
    if (!ready) return
    const timer = window.setTimeout(() => setHidden(true), 650)
    return () => window.clearTimeout(timer)
  }, [ready])

  if (hidden) return null

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#292624] transition-opacity duration-700 ease-out ${
        ready ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-live="polite"
      aria-label="Loading FoodBlog 3D experience"
    >
      {/* Subtle warm radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(242, 140, 69, 0.14) 0%, rgba(41, 38, 36, 0) 58%)',
        }}
      />

      <div className="relative flex flex-col items-center gap-6 px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F28C45]/35 bg-[#30251F]/60 shadow-[0_0_40px_rgba(242,140,69,0.2)]">
          <ChefHat className="h-8 w-8 text-[#F28C45]" strokeWidth={1.75} />
        </div>

        <div className="space-y-1.5">
          <p className="font-editorial text-2xl font-semibold tracking-tight text-[#F8F1E7]">
            FoodBlog
          </p>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F8F1E7]/60">
            Preparing the kitchen scene
          </p>
        </div>

        {/* Actual loading progress bar */}
        <div className="w-56 space-y-2">
          <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#F8F1E7]/12">
            <div
              className="h-full rounded-full bg-[#F28C45] transition-all duration-300 ease-out"
              style={{ width: `${displayPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#F8F1E7]/55">
            <span>Loading 3D assets</span>
            <span className="tabular-nums text-[#F28C45]">{displayPct}%</span>
          </div>
        </div>
      </div>
    </div>
  )
}
