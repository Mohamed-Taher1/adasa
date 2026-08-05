import { Link, useParams } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faChevronLeft, faClock, faCalendar, faCamera, faTag, faShareNodes, faLink, faListUl, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faXTwitter, faLinkedinIn, faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import { faCalendar as faCalendarRegular, faClock as faClockRegular } from '@fortawesome/free-regular-svg-icons'
import postsData from '../../../data/posts.json'

export default function BlogDetails() {
  const { slug } = useParams()
  const post = postsData.posts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <section className="bg-neutral-950 py-32 text-center">
        <p className="text-xl text-white">المقال غير موجود</p>
      </section>
    )
  }

  const formattedDate = new Date(post.date).toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const shortDate = new Date(post.date).toLocaleDateString('ar-EG', {
    day: 'numeric',
    month: 'long',
  })

  const contentBlocks = post.content.split('\n\n')
  const headings = contentBlocks
    .filter((block) => block.startsWith('## '))
    .map((block) => block.replace('## ', ''))

  return (
    <>
      <section className="relative">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-b from-neutral-950/10 via-neutral-950/60 to-neutral-950" />

        <div className="relative px-4 pb-16 pt-8 sm:px-8">

          <div className="flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-700/50 bg-neutral-900/60 px-4 py-2 text-xs backdrop-blur-sm">
              <Link to={"/"}><FontAwesomeIcon icon={faHouse} className="h-3 w-auto text-neutral-400 hover:text-neutral-100" /></Link>
              <FontAwesomeIcon icon={faChevronLeft} className="h-2.5 w-auto text-neutral-500" />
              <Link to={"/blog"} className="text-neutral-300 hover:text-neutral-100">المدونة</Link>
              <FontAwesomeIcon icon={faChevronLeft} className="h-2.5 w-auto text-neutral-500 " />
              <span className="text-orange-500">{post.category}</span>
            </span>
          </div>

          <div className="mx-auto mt-32 max-w-5xl">

            <div className="flex items-center gap-4">
              <Link
                to="/blog"
                state={{ category: post.category }}
                className="rounded-full bg-orange-500 px-4 py-1.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-orange-600"
              >
                {post.category}
              </Link>
              <span className="flex items-center gap-2 text-sm text-neutral-200">
                <FontAwesomeIcon icon={faCalendar} className="h-3.5 w-auto" />
                {formattedDate}
              </span>
              <span className="flex items-center gap-2 text-sm text-neutral-200">
                <FontAwesomeIcon icon={faClock} className="h-3.5 w-auto" />
                {post.readTime}
              </span>
            </div>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
              {post.title}
            </h1>

            <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-neutral-700/50 bg-neutral-900/60 p-3 backdrop-blur-sm">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-14 w-14 rounded-full border-2 border-neutral-600 object-cover"
              />
              <span className="flex flex-col">
                <span className="text-base font-bold text-white">{post.author.name}</span>
                <span className="text-sm text-neutral-400">{post.author.role}</span>
              </span>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-neutral-950 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_300px]">

            <div>

              <div className="rounded-xl border border-orange-500/30 bg-orange-500/5 px-6 py-5">
                <p className="text-base italic leading-relaxed text-orange-400">
                  &quot;{post.excerpt}&quot;
                </p>
              </div>

              <div className="mt-6">
                {contentBlocks.map((block, index) => {
                  if (block.startsWith('## ')) {
                    return (
                      <div key={index} className="mt-16 flex items-center gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-white">
                          <FontAwesomeIcon icon={faCamera} className="h-4 w-auto" />
                        </span>
                        <h2 className="text-2xl font-bold text-white md:text-3xl">
                          {block.replace('## ', '')}
                        </h2>
                      </div>
                    )
                  }
                  return (
                    <p key={index} className="mt-5 text-base leading-loose text-neutral-400">
                      {block}
                    </p>
                  )
                })}
              </div>

              <div className="mt-16 rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white">
                    <FontAwesomeIcon icon={faTag} className="h-4 w-auto" />
                  </span>
                  <h3 className="text-base font-bold text-white">الوسوم</h3>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-neutral-800 px-4 py-2 cursor-pointer text-sm text-neutral-300 transition-all duration-300 border border-neutral-800 hover:border-orange-500 hover:text-orange-500"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white">
                    <FontAwesomeIcon icon={faShareNodes} className="h-4 w-auto" />
                  </span>
                  <h3 className="text-base font-bold text-white">شارك المقال</h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hover:bg-blue-400  cursor-pointer flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-800 text-neutral-300 transition-all duration-300  hover:text-white">
                    <FontAwesomeIcon icon={faXTwitter} className="h-4 w-auto" />
                  </span>
                  <span className=" hover:bg-blue-600 cursor-pointer  flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-800 text-neutral-300 transition-all duration-300  hover:text-white">
                    <FontAwesomeIcon icon={faLinkedinIn} className="h-4 w-auto" />
                  </span>
                  <span className="hover:bg-green-500 cursor-pointer  flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-800 text-neutral-300 transition-all duration-300  hover:text-white">
                    <FontAwesomeIcon icon={faWhatsapp} className="h-4 w-auto" />
                  </span>
                  <span className="hover:bg-orange-500 cursor-pointer  flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-800 text-neutral-300 transition-all duration-300  hover:text-white">
                    <FontAwesomeIcon icon={faLink} className="h-4 w-auto" />
                  </span>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-5 rounded-2xl border border-neutral-800 bg-neutral-900 p-8">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="h-24 w-24 shrink-0 rounded-2xl object-cover"
                />
                <div>
                  <p className="text-xs font-semibold text-orange-500">كاتب المقال</p>
                  <p className="mt-2 text-xl font-bold text-white">{post.author.name}</p>
                  <p className="mt-1 text-sm text-neutral-400">{post.author.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                    مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                  </p>
                </div>
              </div>

            </div>

            <aside>
              <div className="lg:sticky lg:top-8">

              <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/20 text-orange-500">
                    <FontAwesomeIcon icon={faListUl} className="h-4 w-auto" />
                  </span>
                  <h3 className="text-base font-bold text-white">محتويات المقال</h3>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  {headings.map((heading, index) => (
                    <div
                      key={heading}
                      className="group flex items-center gap-3 rounded-lg px-3 py-2 transition-all duration-300 hover:bg-orange-500/10"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-neutral-800 text-xs text-neutral-400 transition-all duration-300 group-hover:text-orange-500 group-hover:bg-orange-500/10 ">
                        {index + 1}
                      </span>
                      <span className="text-sm text-neutral-300 transition-all duration-300 group-hover:text-orange-500">
                        {heading}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-neutral-800 bg-neutral-900 p-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col items-center rounded-xl bg-neutral-800 p-4 text-center">
                    <FontAwesomeIcon icon={faClockRegular} className="h-5 w-auto text-orange-500" />
                    <p className="mt-3 text-sm font-bold text-white">{post.readTime}</p>
                    <p className="mt-1 text-xs text-neutral-500">وقت القراءة</p>
                  </div>

                  <div className="flex flex-col items-center rounded-xl bg-neutral-800 p-4 text-center">
                    <FontAwesomeIcon icon={faCalendarRegular} className="h-5 w-auto text-orange-500" />
                    <p className="mt-3 text-sm font-bold text-white">{shortDate}</p>
                    <p className="mt-1 text-xs text-neutral-500">تاريخ النشر</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-orange-500/30 bg-orange-500/5 p-6 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500 text-white">
                  <FontAwesomeIcon icon={faEnvelope} className="h-5 w-auto" />
                </span>

                <p className="mt-5 text-base font-bold text-white">لا تفوّت جديدنا</p>
                <p className="mt-2 text-sm text-neutral-400">اشترك للحصول على أحدث المقالات</p>

                <Link
                  to="/blog"
                  className="mt-6 block rounded-xl bg-orange-500 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-orange-600"
                >
                  تصفح المزيد
                </Link>
              </div>

              </div>
            </aside>

          </div>
        </div>
      </section>
    </>
  )
}
