import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar, faClock, faArrowLeft } from '@fortawesome/free-solid-svg-icons'

export default function HomeFeaturedCard({ post }) {
  const formattedDate = new Date(post.date).toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group grid cursor-pointer overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 transition-all duration-300 hover:border-orange-500 md:min-h-96 md:grid-cols-2"
    >
      <div className="relative h-64 md:h-auto">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition-all duration-300 group-hover:scale-105"
        />
        <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
          <FontAwesomeIcon icon={faStar} className="h-3 w-3" />
          مميز
        </span>
      </div>

      <div className="flex flex-col p-8 md:p-10">
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
            {post.category}
          </span>
          <span className="flex items-center gap-2 text-xs text-neutral-400">
            <FontAwesomeIcon icon={faClock} className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-bold leading-snug text-white transition-all duration-300 group-hover:text-orange-500 md:text-3xl">
          {post.title}
        </h3>

        <p className="mt-4 text-sm leading-loose text-neutral-400">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-10">
          <div className="flex items-center gap-3">
            <span className="relative">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-11 w-11 rounded-full border-2 border-neutral-700 object-cover"
              />
              <span className="absolute bottom-0 left-0 h-3 w-3 rounded-full border-2 border-neutral-900 bg-orange-500" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold text-white">{post.author.name}</span>
              <span className="text-xs text-neutral-500">{formattedDate}</span>
            </span>
          </div>

          <span className="flex items-center gap-2 text-sm font-semibold text-orange-500">
            اقرأ المقال
            <FontAwesomeIcon icon={faArrowLeft} className="h-3 w-3" />
          </span>
        </div>
      </div>
    </Link>
  )
}
