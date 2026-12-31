import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, Sparkles, X } from 'lucide-react'
import StarBorder from '@/components/react-bits/StarBorder'
import { useAuth } from '@/contexts/AuthContext'

const links = [
  { label: 'Features', href: '#features' },
  { label: 'Modules', href: '#modules' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Impact', href: '#impact' },
]

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const { user } = useAuth()
  const authed = !!user

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl shadow-[0_8px_40px_rgba(0,0,0,0.35)]'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <div className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-600 to-fuchsia-600 shadow-[0_0_24px_rgba(124,58,237,0.45)] transition-transform duration-300 group-hover:scale-105">
            <Sparkles size={19} className="text-white" />
            <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
          <div className="leading-none">
            <div className="text-[18px] font-extrabold tracking-tight text-white">
              Edu<span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">Sphere</span> AI
            </div>
            <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em] text-white/40">Smart Campus OS</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-[13px] font-medium text-white/65 transition hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to={authed ? '/dashboard' : '/login'}
            className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-white/75 transition hover:text-white"
          >
            Sign in
          </Link>
          <StarBorder
            as={Link}
            to={authed ? '/dashboard' : '/login'}
            color="#22D3EE"
            trailColor="#A855F7"
            duration={5}
            className="!px-6 !py-3 !text-[13px] !font-bold !text-white"
            style={{ background: 'linear-gradient(135deg, #4F46E5, #9333EA)', borderRadius: 999 }}
          >
            <span className="flex items-center gap-2">
              {authed ? 'Open Dashboard' : 'Get Started Free'}
              <ArrowRight size={15} />
            </span>
          </StarBorder>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(v => !v)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/80 lg:hidden"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#070b1d]/95 px-5 py-5 backdrop-blur-2xl lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map(item => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-[14px] font-medium text-white/80 transition hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-white/10 pt-4">
            <Link
              to={authed ? '/dashboard' : '/login'}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center text-[14px] font-semibold text-white"
            >
              Sign in
            </Link>
            <Link
              to={authed ? '/dashboard' : '/login'}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-4 py-3 text-center text-[14px] font-bold text-white shadow-[0_10px_30px_rgba(124,58,237,0.3)]"
            >
              {authed ? 'Open Dashboard' : 'Get Started Free'} →
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
