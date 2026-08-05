import { useState } from 'react'
import { useLocation } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faNewspaper, faMagnifyingGlass, faBars, faTableCellsLarge, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import postsData from '../../../data/posts.json'
import FeaturedArticleCard from '../../../components/FeaturedArticleCard/FeaturedArticleCard'

export default function Blog() {
  const location = useLocation()
  const categoryFromLink = location.state?.category

  const [view, setView] = useState('grid')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(categoryFromLink || 'جميع المقالات')
  const [currentPage, setCurrentPage] = useState(1)

  const postsPerPage = 6

  const filteredPosts = postsData.posts.filter((post) => {
    const matchesCategory = category === 'جميع المقالات' || post.category === category
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)

  const lastIndex = currentPage * postsPerPage
  const firstIndex = lastIndex - postsPerPage
  const currentPosts = filteredPosts.slice(firstIndex, lastIndex)

  const pageNumbers = []
  for (let page = 1; page <= totalPages; page++) {
    pageNumbers.push(page)
  }

  return (
    <>
      <section className="relative overflow-hidden bg-neutral-950 px-4 py-20 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <FontAwesomeIcon icon={faNewspaper} className="h-3.5 w-auto" />
            مدوننا
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl">
            استكشف <span className="text-orange-500">مقالاتنا</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400 sm:text-xl">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>

        </div>
      </section>

      <section className="bg-neutral-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:w-80">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="absolute left-4 top-1/2 h-4 w-auto -translate-y-1/2 text-neutral-500"
              />
              <input
                type="text"
                placeholder="ابحث في المقالات..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value)
                  setCurrentPage(1)
                }}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900 py-3 pl-12 pr-4 text-right text-sm text-white placeholder:text-neutral-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setCategory('جميع المقالات')
                  setCurrentPage(1)
                }}
                className={
                  category === 'جميع المقالات'
                    ? 'rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white'
                    : 'rounded-full border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-neutral-300 transition-all duration-300 hover:border-orange-500 hover:text-white'
                }
              >
                جميع المقالات
              </button>

              {postsData.categories.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setCategory(item.name)
                    setCurrentPage(1)
                  }}
                  className={
                    category === item.name
                      ? 'rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white'
                      : 'rounded-full border border-neutral-800 bg-neutral-900 px-4 py-2 text-sm text-neutral-300 transition-all duration-300 hover:border-orange-500 hover:text-white'
                  }
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-16 flex items-center justify-between">
            <p className="text-sm text-neutral-400">
              عرض <span className="font-bold text-white">{filteredPosts.length}</span> مقالات
            </p>

            <div className="flex items-center gap-1 rounded-xl border border-neutral-800 bg-neutral-900 p-1.5">
              <button
                type="button"
                onClick={() => setView('grid')}
                className={
                  view === 'grid'
                    ? 'flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white'
                    : 'flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 transition-all duration-300 hover:text-white'
                }
              >
                <FontAwesomeIcon icon={faTableCellsLarge} className="h-4 w-auto" />
              </button>

              <button
                type="button"
                onClick={() => setView('list')}
                className={
                  view === 'list'
                    ? 'flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white'
                    : 'flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 transition-all duration-300 hover:text-white'
                }
              >
                <FontAwesomeIcon icon={faBars} className="h-4 w-auto" />
              </button>
            </div>
          </div>

          <div
            className={
              view === 'grid'
                ? 'mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
                : 'mt-8 flex flex-col gap-5'
            }
          >
            {currentPosts.map((post) => (
              <FeaturedArticleCard key={post.id} post={post} view={view} />
            ))}
          </div>

          <div className="mt-14 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 transition-all duration-300 hover:text-white disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faChevronRight} className="h-3.5 w-auto" />
            </button>

            {pageNumbers.map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={
                  page === currentPage
                    ? 'flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-sm font-bold text-white'
                    : 'flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-sm font-bold text-neutral-400 transition-all duration-300 hover:text-white'
                }
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-400 transition-all duration-300 hover:text-white disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faChevronLeft} className="h-3.5 w-auto" />
            </button>
          </div>

          <p className="mt-4 text-center text-sm text-neutral-500">
            صفحة {currentPage} من {totalPages}
          </p>

        </div>
      </section>
    </>
  )
}
