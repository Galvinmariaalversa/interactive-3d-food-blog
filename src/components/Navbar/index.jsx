import { useState } from 'react'
import { ChefHat, Search, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Home', id: 'hero', href: '#hero' },
  { label: 'Recipes', id: 'recipes', href: '#recipes' },
  { label: 'Stories', id: 'stories', href: '#stories' },
  { label: 'Tips', id: 'tips', href: '#tips' },
  { label: 'About', id: 'about', href: '#about' },
]

export function Navbar({
  activeSection = 'hero',
  scrolledPastHero = false,
  onOpenSearch,
  onOpenSubscribe,
  onNavigateSection,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (e, item) => {
    e.preventDefault()
    setMobileOpen(false)
    if (onNavigateSection) {
      onNavigateSection(item.id)
    } else {
      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolledPastHero
          ? 'border-b border-[#F8F1E7]/10 bg-[#241F1C]/82 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 w-full max-w-[1680px] items-center justify-between px-5 sm:px-8 lg:px-14 xl:px-20"
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
          className="group flex items-center gap-2.5 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45]"
        >
          <ChefHat
            className="h-7 w-7 text-[#F28C45] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105"
            strokeWidth={1.9}
          />
          <span className="font-sans-ui text-lg font-semibold tracking-tight text-[#F8F1E7] sm:text-xl">
            FoodBlog
          </span>
        </a>

        {/* Desktop navigation links */}
        <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`nav-link text-[14px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                    isActive
                      ? 'is-active text-[#F8F1E7]'
                      : 'text-[#F8F1E7]/78 hover:text-[#F8F1E7]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search recipes and stories"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#F8F1E7]/85 transition-all duration-200 hover:bg-[#F8F1E7]/10 hover:text-[#F28C45] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F28C45]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.9} />
          </button>

          <button
            type="button"
            onClick={onOpenSubscribe}
            className="hidden cursor-pointer rounded-full bg-[#F28C45] px-5 py-2 text-[13.5px] font-semibold text-[#F8F1E7] shadow-[0_6px_24px_rgba(242,140,69,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f59a5a] hover:shadow-[0_10px_28px_rgba(242,140,69,0.42)] active:translate-y-0 sm:inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E7]"
          >
            Subscribe
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F1E7]/15 text-[#F8F1E7] transition-colors hover:bg-[#F8F1E7]/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="editorial-glass mx-4 mt-1 rounded-2xl p-5 shadow-2xl lg:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`block rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F28C45]/18 text-[#F28C45]'
                        : 'text-[#F8F1E7]/90 hover:bg-[#F8F1E7]/10 hover:text-[#F28C45]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenSubscribe?.()
            }}
            className="mt-4 w-full rounded-full bg-[#F28C45] px-5 py-2.5 text-sm font-semibold text-[#F8F1E7] shadow-lg transition-colors hover:bg-[#f59a5a]"
          >
            Subscribe
          </button>
        </div>
      )}
    </header>
  )
}
