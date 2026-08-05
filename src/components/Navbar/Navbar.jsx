import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass, faBars, faXmark } from '@fortawesome/free-solid-svg-icons'

export default function Navbar() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-900 bg-neutral-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">

        <Link to="/" className="flex group cursor-pointer items-center gap-4">
          <img src="/logo-GdqARQRt.png" alt="عدسة" className="h-14 w-14 group-hover:scale-110 transition-all duration-300" />
          <span className="flex flex-col">
            <span className="text-2xl font-bold leading-tight text-white">عدسة</span>
            <span className="text-xs text-orange-500">عالم التصوير الفوتوغرافي</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-neutral-800 bg-neutral-900 p-1 md:flex">
          <NavLink to="/" className="rounded-full px-4 py-1.5 text-sm text-neutral-400">
            الرئيسية
          </NavLink>
          <NavLink to="/blog" className="rounded-full px-4 py-1.5 text-sm text-neutral-400">
            المدونة
          </NavLink>
          <NavLink to="/about" className="rounded-full px-4 py-1.5 text-sm text-neutral-400">
            من نحن
          </NavLink>
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <span className="cursor-pointer text-neutral-300 hover:text-white">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="h-5 w-5" />
          </span>

          <Link
            to="/blog"
            className="rounded-full cursor-pointer bg-linear-to-b from-orange-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/40 hover:from-orange-600 hover:to-orange-700"
          >
            ابدأ القراءة
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="cursor-pointer text-2xl text-white md:hidden"
        >
          <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} className="h-6 w-auto" />
        </button>

      </div>

      {isMenuOpen && (
        <div className="px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-2 rounded-2xl border border-neutral-800 bg-neutral-900 p-4">

            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className={
                location.pathname === '/'
                  ? 'rounded-xl bg-orange-500/10 px-4 py-3 text-sm font-semibold text-orange-500'
                  : 'rounded-xl px-4 py-3 text-sm text-neutral-300 transition-all duration-300 hover:text-orange-500'
              }
            >
              الرئيسية
            </Link>

            <Link
              to="/blog"
              onClick={() => setIsMenuOpen(false)}
              className={
                location.pathname === '/blog'
                  ? 'rounded-xl bg-orange-500/10 px-4 py-3 text-sm font-semibold text-orange-500'
                  : 'rounded-xl px-4 py-3 text-sm text-neutral-300 transition-all duration-300 hover:text-orange-500'
              }
            >
              المدونة
            </Link>

            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className={
                location.pathname === '/about'
                  ? 'rounded-xl bg-orange-500/10 px-4 py-3 text-sm font-semibold text-orange-500'
                  : 'rounded-xl px-4 py-3 text-sm text-neutral-300 transition-all duration-300 hover:text-orange-500'
              }
            >
              من نحن
            </Link>

            <Link
              to="/blog"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 rounded-full bg-linear-to-b from-orange-500 to-orange-600 py-3 text-center text-sm font-bold text-white shadow-lg shadow-orange-500/40"
            >
              ابدأ القراءة
            </Link>

          </div>
        </div>
      )}
    </header>
  )
}
