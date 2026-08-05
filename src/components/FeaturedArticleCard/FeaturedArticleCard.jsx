import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faCalendar, faArrowLeft, faChevronLeft } from '@fortawesome/free-solid-svg-icons'

export default function FeaturedArticleCard({ post, view }) {
  const formattedDate = new Date(post.date).toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  if (view === 'grid') {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className="group flex cursor-pointer hover:-translate-y-1 flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition-all duration-300 hover:border-orange-500"
      >
        <div className="relative">
          <img
            src={post.image}
            alt={post.title}
            className="h-52 w-full object-cover transition-all duration-300 group-hover:scale-105"
          />
          <span className="absolute right-5 top-5 rounded-full bg-neutral-900/80 px-3 py-1 text-xs font-semibold text-white">
            {post.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <FontAwesomeIcon icon={faClock} className="h-3 w-auto" />
            {post.readTime}
            <span className="h-1 w-1 rounded-full bg-neutral-600" />
            {formattedDate}
          </div>

          <h3 className="mt-4 text-xl font-bold text-white transition-all duration-300 group-hover:text-orange-500">
            {post.title}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-neutral-400">
            {post.excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between border-t border-neutral-800 pt-5">
            <div className="flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="flex flex-col">
                <span className="text-sm font-semibold text-white">{post.author.name}</span>
                <span className="text-xs text-neutral-500">{post.author.role}</span>
              </span>
            </div>

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/20 text-orange-500 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
              <FontAwesomeIcon icon={faChevronLeft} className="h-3 w-auto" />
            </span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex cursor-pointer hover:-translate-y-1 flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition-all duration-300 hover:border-orange-500 md:flex-row"
    >

      <div className="h-56 shrink-0 overflow-hidden md:h-auto md:w-80">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
            {post.category}
          </span>
          <span className="flex items-center gap-2 text-xs text-neutral-400">
            <FontAwesomeIcon icon={faClock} className="h-3 w-auto" />
            {post.readTime}
          </span>
          <span className="flex items-center gap-2 text-xs text-neutral-400">
            <FontAwesomeIcon icon={faCalendar} className="h-3 w-auto" />
            {formattedDate}
          </span>
        </div>

        <h3 className="mt-4 text-2xl font-bold leading-snug text-white transition-all duration-300 group-hover:text-orange-500 md:text-3xl">
          {post.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-neutral-400">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-white">{post.author.name}</span>
              <span className="text-xs text-neutral-500">{post.author.role}</span>
            </span>
          </div>

          <span className="flex items-center gap-2 text-sm font-semibold text-orange-500">
            اقرأ المقال
            <FontAwesomeIcon icon={faArrowLeft} className="h-3 w-auto" />
          </span>
        </div>
      </div>

    </Link>
  )
}
