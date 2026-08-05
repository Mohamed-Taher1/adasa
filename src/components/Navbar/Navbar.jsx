import { NavLink, Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

export default function Navbar() {
  return (
    <header className="border-b border-neutral-900 bg-neutral-950">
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

        <div className="flex items-center gap-6">
          <span className="text-neutral-300 hover:text-white">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="h-5 w-5" />
          </span>

          <Link
            to="/blog"
            className="rounded-full cursor-pointer bg-linear-to-b from-orange-500 to-orange-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/40 hover:from-orange-600 hover:to-orange-700"
          >
            ابدأ القراءة
          </Link>
        </div>

      </div>
    </header>
  )
}
