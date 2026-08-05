import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faNewspaper } from '@fortawesome/free-solid-svg-icons'
import { faFaceFrown } from '@fortawesome/free-regular-svg-icons'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-neutral-950 px-4 py-24 text-center">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px]" />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center">

        <h1 className="bg-linear-to-b from-amber-400 to-orange-500 bg-clip-text text-8xl font-extrabold leading-none text-transparent sm:text-9xl lg:text-9xl">
          404
        </h1>

        <div className="relative mt-12 flex h-28 w-28 items-center justify-center rounded-full bg-linear-to-br from-orange-500/25 to-orange-500/5">
          <FontAwesomeIcon icon={faFaceFrown} className="h-10 w-auto text-orange-500" />

          <span className="absolute -right-2 -top-2 h-5 w-5 animate-bounce rounded-full bg-orange-500" />
          <span className="absolute -bottom-1 -left-3 h-4 w-4 animate-pulse rounded-full bg-amber-400" />
        </div>

        <h2 className="mt-10 text-2xl font-bold text-white sm:text-3xl">
          عفواً! الصفحة غير موجودة
        </h2>

        <p className="mt-4 max-w-lg text-lg leading-relaxed text-neutral-400">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="inline-flex cursor-pointer items-center hover:-translate-y-1 gap-2 rounded-full bg-orange-500 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:bg-orange-600"
          >
            <FontAwesomeIcon icon={faHouse} className="h-4 w-auto" />
            الذهاب للرئيسية
          </Link>

          <Link
            to="/blog"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-neutral-700 px-8 py-4 text-base font-semibold text-neutral-200 transition-all duration-300 hover:border-orange-500 hover:text-orange-500 hover:bg-amber-500/10"
          >
            <FontAwesomeIcon icon={faNewspaper} className="h-4 w-auto" />
            تصفح المقالات
          </Link>
        </div>

        <div className="mt-14 w-full max-w-lg border-t border-neutral-800" />

        <p className="mt-6 text-sm text-neutral-500">قد تجد هذه مفيدة:</p>

        <div className="mt-3 flex items-center gap-3 text-sm">
          <Link to="/blog" className="cursor-pointer text-orange-500 transition-all duration-300 hover:text-orange-400">
            المدونة
          </Link>
          <span className="h-1 w-1 rounded-full bg-neutral-600" />
          <Link to="/about" className="cursor-pointer text-orange-500 transition-all duration-300 hover:text-orange-400">
            من نحن
          </Link>
          <span className="h-1 w-1 rounded-full bg-neutral-600" />
          <span className="text-orange-500">الخصوصية</span>
        </div>

      </div>
    </section>
  )
}
