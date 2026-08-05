import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart, faChevronLeft } from '@fortawesome/free-solid-svg-icons'
import { faXTwitter, faGithub, faLinkedinIn, faYoutube } from '@fortawesome/free-brands-svg-icons'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-neutral-900 bg-neutral-950">

      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.10),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-orange-400 to-orange-600 text-2xl font-bold text-white shadow-lg shadow-orange-500/50">
                ع
              </span>
              <span className="text-2xl font-bold text-white">عدسة</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-neutral-400">
              مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div className="mt-6 flex gap-3">
              <span className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-neutral-800 text-neutral-300 transition-all duration-300 hover:bg-blue-400 hover:text-white hover:scale-115">
                <FontAwesomeIcon icon={faXTwitter} className="h-4 w-4" />
              </span>
              <span className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-neutral-800 text-neutral-300 transition-all duration-300 hover:bg-neutral-700 hover:text-white hover:scale-115">
                <FontAwesomeIcon icon={faGithub} className="h-4 w-4" />
              </span>
              <span className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-neutral-800 text-neutral-300 transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-115">
                <FontAwesomeIcon icon={faLinkedinIn} className="h-4 w-4" />
              </span>
              <span className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-neutral-800 text-neutral-300 transition-all duration-300 hover:bg-red-500 hover:text-white hover:scale-115">
                <FontAwesomeIcon icon={faYoutube} className="h-4 w-4" />
              </span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-8 bg-orange-500" />
              <h3 className="text-lg font-bold text-white">استكشف</h3>
            </div>

            <ul className="mt-6 space-y-4 text-sm text-neutral-400">
              <li>
                <Link to="/" className="group flex cursor-pointer items-center gap-2 transition-all duration-250 hover:-translate-x-1 hover:text-orange-500">
                  <span className="hidden group-hover:inline-block">
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-auto" />
                  </span>
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/blog" className="group flex cursor-pointer items-center gap-2 transition-all duration-250 hover:-translate-x-1 hover:text-orange-500">
                  <span className="hidden group-hover:inline-block">
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-auto" />
                  </span>
                  المدونة
                </Link>
              </li>
              <li>
                <Link to="/about" className="group flex cursor-pointer items-center gap-2 transition-all duration-250 hover:-translate-x-1 hover:text-orange-500">
                  <span className="hidden group-hover:inline-block">
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-auto" />
                  </span>
                  من نحن
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-8 bg-orange-500" />
              <h3 className="text-lg font-bold text-white">التصنيفات</h3>
            </div>

            <ul className="mt-6 space-y-4 text-sm text-neutral-400">
              <li>
                <Link to="/blog" state={{ category: 'إضاءة' }} className="group flex cursor-pointer items-center gap-2 transition-all duration-250 hover:-translate-x-1 hover:text-orange-500">
                  <span className="hidden group-hover:inline-block">
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-auto" />
                  </span>
                  إضاءة
                </Link>
              </li>
              <li>
                <Link to="/blog" state={{ category: 'بورتريه' }} className="group flex cursor-pointer items-center gap-2 transition-all duration-250 hover:-translate-x-1 hover:text-orange-500">
                  <span className="hidden group-hover:inline-block">
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-auto" />
                  </span>
                  بورتريه
                </Link>
              </li>
              <li>
                <Link to="/blog" state={{ category: 'مناظر طبيعية' }} className="group flex cursor-pointer items-center gap-2 transition-all duration-250 hover:-translate-x-1 hover:text-orange-500">
                  <span className="hidden group-hover:inline-block">
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-auto" />
                  </span>
                  مناظر طبيعية
                </Link>
              </li>
              <li>
                <Link to="/blog" state={{ category: 'تقنيات' }} className="group flex cursor-pointer items-center gap-2 transition-all duration-250 hover:-translate-x-1 hover:text-orange-500">
                  <span className="hidden group-hover:inline-block">
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-auto" />
                  </span>
                  تقنيات
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-8 bg-orange-500" />
              <h3 className="text-lg font-bold text-white">ابقى على اطلاع</h3>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-neutral-400">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>

            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="mt-5 w-full focus:outline-none focus:ring-1 focus:ring-orange-600 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-3 text-right text-sm text-white placeholder:text-neutral-500"
            />

            <button
              type="button"
              className="mt-4 w-full cursor-pointer  transition duration-300 hover:-translate-y-1 focus:outline-none focus:ring-1 focus:ring-orange-600 rounded-full bg-linear-to-b from-orange-500 to-orange-600 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/40 hover:from-orange-600 hover:to-orange-700"
            >
              اشترك
            </button>
          </div>

        </div>
      </div>

      <div className="border-t border-neutral-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 text-sm text-neutral-500 sm:flex-row sm:justify-between sm:px-8">

          <p className="flex items-center gap-1.5">
            © 2026 عدسة. صنع بكل
            <FontAwesomeIcon icon={faHeart} className="h-3.5 w-3.5 text-orange-500" />
            جميع الحقوق محفوظة.
          </p>

          <div className="flex items-center gap-6">
            <span className="cursor-pointer transition-all duration-300 hover:text-orange-500">
              سياسة الخصوصية
            </span>
            <span className="cursor-pointer transition-all duration-300 hover:text-orange-500">
              شروط الخدمة
            </span>
          </div>

        </div>
      </div>

    </footer>
  )
}
