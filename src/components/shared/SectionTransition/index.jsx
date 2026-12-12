/**
 * Smooth gradient transition bridge connecting consecutive sections
 * so the background palette flows continuously like a single culinary journey.
 */
export function SectionTransition({
  from = '#292624',
  to = '#211D1A',
  accent = false,
  className = '',
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative z-30 h-10 w-full overflow-hidden sm:h-14 ${className}`}
      style={{
        background: `linear-gradient(180deg, ${from} 0%, ${to} 100%)`,
      }}
    >
      {accent && (
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-px w-[min(86%,1200px)] -translate-y-1/2"
          style={{
            background:
              'linear-gradient(90deg, rgba(242,140,69,0) 0%, rgba(242,140,69,0.38) 50%, rgba(242,140,69,0) 100%)',
          }}
        />
      )}
    </div>
  )
}
