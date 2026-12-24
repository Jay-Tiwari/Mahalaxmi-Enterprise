import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import MELogo from './MELogo.jsx'
import { BUSINESS_INFO } from '../data/business.js'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#solutions', label: 'Solutions' },
  { href: '#why-us', label: 'Why Us' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E2E8F0] bg-white/90 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Brand Logo & Name */}
        <a href="#home" className="flex items-center gap-3 focus:outline-none">
          <MELogo size={42} />
          <div className="leading-tight">
            <span className="block text-[1.05rem] font-extrabold tracking-tight text-[#1A2B5F] sm:text-lg">
              Mahalaxmi Enterprises
            </span>
            <span className="hidden text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[#C82333] sm:block">
              IT • Billing • Security
            </span>
          </div>
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="group relative text-[0.95rem] font-medium text-[#334155] transition-colors hover:text-[#1A2B5F]"
            >
              {label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#00A8C6] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right: Call Now Pill Button + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={BUSINESS_INFO.phones[0].href}
            className="inline-flex items-center gap-2 rounded-full bg-[#C82333] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#A71D2A] hover:shadow-md active:scale-[0.97]"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Call Now</span>
            <span className="sm:hidden">Call</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] p-2 text-[#1A2B5F] transition-colors hover:bg-[#F4F7FA] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-4 shadow-md md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[0.95rem] font-medium text-[#1A2B5F] transition-colors hover:bg-[#F4F7FA]"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
