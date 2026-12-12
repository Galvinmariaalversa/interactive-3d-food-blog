import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Shared mutable animation state read directly by Three.js useFrame loops
 * and updated smoothly by GSAP ScrollTrigger — avoiding React re-render overhead.
 */
export const scrollState = {
  progress: 0, // 0..1 overall pinned hero progress
  stage: 0, // 0..3
  // Stage-specific interpolated weights (0..1)
  explode: 0, // Stage 2 ingredient separation
  cook: 0, // Stage 3 swirl & gather toward pan
  settle: 0, // Stage 4 settle into pan & onto countertop
  steamIntensity: 0,
  cameraZoom: 0,
  heroTextOpacity: 1,
  heroTextY: 0,
  finalTextOpacity: 0,
  finalTextY: 28,
}

export const STAGES = [
  {
    id: 0,
    key: 'intro',
    label: 'Introduction',
    range: [0, 0.25],
    targetProgress: 0.02,
  },
  {
    id: 1,
    key: 'explosion',
    label: 'Ingredient Explosion',
    range: [0.25, 0.5],
    targetProgress: 0.38,
  },
  {
    id: 2,
    key: 'cooking',
    label: 'Cooking Experience',
    range: [0.5, 0.75],
    targetProgress: 0.64,
  },
  {
    id: 3,
    key: 'final',
    label: 'Final Dish',
    range: [0.75, 1],
    targetProgress: 0.94,
  },
]

export function getStageFromProgress(progress) {
  if (progress < 0.25) return 0
  if (progress < 0.5) return 1
  if (progress < 0.75) return 2
  return 3
}

/**
 * Creates the pinned GSAP ScrollTrigger timeline for the 300vh hero experience.
 * All progress values are scrubbed so scrolling upward reverses every motion naturally.
 */
export function createHeroScrollTimeline({
  triggerEl,
  onStageChange,
  onProgressUpdate,
}) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: triggerEl,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.05,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = self.progress
        scrollState.progress = p
        const nextStage = getStageFromProgress(p)
        if (nextStage !== scrollState.stage) {
          scrollState.stage = nextStage
          onStageChange?.(nextStage)
        }
        onProgressUpdate?.(p, nextStage)
      },
    },
  })

  // Timeline duration normalized to 1.0 (matches 0% -> 100% of scroll)
  // Stage 1 -> Stage 2 (0.20 -> 0.50): fade intro text, explode ingredients, zoom closer
  tl.to(
    scrollState,
    {
      heroTextOpacity: 0,
      heroTextY: -36,
      duration: 0.2,
      ease: 'power2.inOut',
    },
    0.18
  )
    .to(
      scrollState,
      {
        explode: 1,
        cameraZoom: 0.55,
        duration: 0.28,
        ease: 'power2.inOut',
      },
      0.22
    )
    // Stage 3 (0.50 -> 0.75): ingredients converge, steam intensifies, perspective shifts
    .to(
      scrollState,
      {
        explode: 0.15,
        cook: 1,
        steamIntensity: 1,
        cameraZoom: 0.85,
        duration: 0.26,
        ease: 'power2.inOut',
      },
      0.5
    )
    // Stage 4 (0.75 -> 1.0): settle into pan, pan descends to countertop, camera eases out, reveal final text
    .to(
      scrollState,
      {
        explode: 0,
        cook: 0.35,
        settle: 1,
        steamIntensity: 0.55,
        cameraZoom: 0.08,
        duration: 0.24,
        ease: 'power2.inOut',
      },
      0.74
    )
    .to(
      scrollState,
      {
        finalTextOpacity: 1,
        finalTextY: 0,
        duration: 0.18,
        ease: 'power3.out',
      },
      0.78
    )

  return tl
}
