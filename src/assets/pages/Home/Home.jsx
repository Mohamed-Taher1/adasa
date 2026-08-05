import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenNib, faFolder, faUsers, faNewspaper, faArrowLeft, faCircleInfo, faChevronLeft, faUser, faSun, faMountainSun, faSliders, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import postsData from '../../../data/posts.json'
import HomeFeaturedCard from '../../../components/HomeFeaturedCard/HomeFeaturedCard'
import FeaturedArticleCard from '../../../components/FeaturedArticleCard/FeaturedArticleCard'

const categoryIcons = {
  'إضاءة': faSun,
  'بورتريه': faUser,
  'مناظر طبيعية': faMountainSun,
  'تقنيات': faSliders,
  'معدات': faSun,
}

export default function Home() {
  const featuredPosts = postsData.posts.filter((post) => post.featured)
  const latestPosts = postsData.posts.slice(3, 6)

  return (
    <>
      <section className="relative overflow-hidden bg-neutral-950 px-4 py-20 text-center sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-900/70 px-4 py-1.5 text-sm font-medium text-neutral-300">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500/50  " />
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
            مرحباً بك في عدسة
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl lg:text-8xl">
            اكتشف <span className="text-orange-500">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-neutral-400 sm:text-2xl">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Link
              to={"/blog"}
              className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 text-base font-semibold text-white hover:bg-orange-600"
            >
              استكشف المقالات
              <FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4" />
            </Link>

            <Link
              to={"/about"}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-8 py-4 text-base font-semibold text-neutral-200 hover:text-orange-500 hover:border-orange-500 hover:bg-orange-500/10 transition-colors duration-200"
            >
              <FontAwesomeIcon icon={faCircleInfo} className="h-4 w-4" />
              اعرف المزيد
            </Link>
          </div>

          <div className="mt-14 grid w-full max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:scale-105">
              <FontAwesomeIcon icon={faNewspaper} className="h-10 w-auto text-orange-500" />
              <span className="mt-3 text-2xl font-bold text-orange-500">+50</span>
              <span className="mt-2 text-sm text-neutral-400">مقالة</span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:scale-105">
              <FontAwesomeIcon icon={faUsers} className="h-10 w-auto text-orange-500" />
              <span className="mt-3 text-2xl font-bold text-orange-500">+10ألف</span>
              <span className="mt-2 text-sm text-neutral-400">قارئ</span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:scale-105">
              <FontAwesomeIcon icon={faFolder} className="h-10 w-auto text-orange-500" />
              <span className="mt-3 text-2xl font-bold text-orange-500">4</span>
              <span className="mt-2 text-sm text-neutral-400">تصنيفات</span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:scale-105">
              <FontAwesomeIcon icon={faPenNib} className="h-10 w-auto text-orange-500" />
              <span className="mt-3 text-2xl font-bold text-orange-500">6</span>
              <span className="mt-2 text-sm text-neutral-400">كاتب</span>
            </div>
          </div>

        </div>
      </section>

      <section className="bg-neutral-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500/50" />
                مميز
              </span>

              <h2 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                مقالات مختارة
              </h2>

              <p className="mt-4 text-lg text-neutral-400 md:text-xl">
                محتوى منتقى لبدء رحلة تعلمك
              </p>
            </div>

            <Link
              to="/blog"
              className="inline-flex cursor-pointer items-center gap-2 self-start rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600 sm:self-auto"
            >
              عرض الكل
              <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-3" />
            </Link>
          </div>

          <div className="mt-12 flex flex-col gap-8">
            {featuredPosts.map((post) => (
              <HomeFeaturedCard key={post.id} post={post} />
            ))}
          </div>

        </div>
      </section>

      <section className="border-y border-neutral-800 bg-[#111111] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">

          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500/50" />
              التصنيفات
            </span>

            <h2 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
              استكشف حسب الموضوع
            </h2>

            <p className="mt-4 text-lg text-neutral-400">
              اعثر على محتوى مصمم حسب اهتماماتك
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {postsData.categories.map((category) => (
              <Link
                key={category.name}
                to="/blog"
                state={{ category: category.name }}
                className="group cursor-pointer rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-linear-to-bl hover:from-orange-400 hover:to-orange-600 hover:shadow-lg hover:shadow-orange-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/20 text-orange-500 transition-all duration-300 group-hover:bg-black/20 group-hover:text-white">
                    <FontAwesomeIcon icon={categoryIcons[category.name]} className="h-5 w-5" />
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-3" />
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{category.name}</h3>
                <p className="mt-2 text-sm text-neutral-400 transition-all duration-300 group-hover:text-white">{category.count} مقالة</p>
              </Link>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-neutral-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500/50" />
                الأحدث
              </span>

              <h2 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
                أحدث المقالات
              </h2>

              <p className="mt-4 text-lg text-neutral-400 md:text-xl">
                محتوى جديد طازج من المطبعة
              </p>
            </div>

            <Link
              to="/blog"
              className="flex group cursor-pointer items-center gap-2 self-start text-lg font-semibold transition-all duration-300 text-orange-500 hover:text-orange-400 sm:self-auto"
            >
              عرض جميع المقالات
              <FontAwesomeIcon icon={faArrowLeft} className="h-4 w-4 group-hover:-translate-x-1 transition-all duration-300" />
            </Link>
          </div>

          <div className="mt-12 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <FeaturedArticleCard key={post.id} post={post} view="grid" />
            ))}
          </div>

        </div>
      </section>

      <section className="bg-neutral-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">

          <div className="mx-auto max-w-4xl rounded-3xl border border-neutral-800 bg-neutral-900 p-8 text-center sm:p-16">

            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500 text-white">
              <FontAwesomeIcon icon={faEnvelope} className="h-7 w-7" />
            </span>

            <h2 className="mt-6 text-3xl font-extrabold text-orange-500 sm:text-4xl">
              اشترك في نشرتنا الإخبارية
            </h2>

            <p className="mt-4 text-lg text-neutral-400">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
            </p>

            <div className="mx-auto mt-10 flex max-w-lg flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-1 rounded-xl border border-neutral-800 bg-neutral-950 px-5 py-4 text-right text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-orange-600"
              />
              <button
                type="button"
                className="rounded-xl bg-orange-500 px-8 py-4 text-sm font-bold text-white transition duration-200 hover:bg-orange-600"
              >
                اشترك الآن
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-500">
              <div className="flex -space-x-2">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                  alt=""
                  className="h-8 w-8 rounded-full border-2 border-neutral-900 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
                  alt=""
                  className="h-8 w-8 rounded-full border-2 border-neutral-900 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
                  alt=""
                  className="h-8 w-8 rounded-full border-2 border-neutral-900 object-cover"
                />
              </div>

              <span>
                انضم لـ <span className="font-bold text-white">+10,000</span> مصور
              </span>

              <span className="h-1 w-1 rounded-full bg-neutral-600" />
              <span>بدون إزعاج</span>

              <span className="h-1 w-1 rounded-full bg-neutral-600" />
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>

          </div>

        </div>
      </section>
    </>
  )
}
