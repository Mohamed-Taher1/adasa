import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUsers, faNewspaper, faPenNib, faBookOpen, faBullseye, faBolt, faHandshake, faArrowsRotate, faCheck, faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faXTwitter, faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import postsData from '../../../data/posts.json'

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-neutral-950 px-4 py-24 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-4xl flex-col items-center">

          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500/50" />
            من نحن
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            مهمتنا هي <span className="text-orange-500">الإعلام والإلهام</span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-400 sm:text-xl">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="mt-12 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:scale-105">
              <FontAwesomeIcon icon={faUsers} className="h-10 w-auto text-orange-500" />
              <span className="mt-3 text-2xl font-bold text-orange-500">+2مليون</span>
              <span className="mt-2 text-sm text-neutral-400">قارئ شهرياً</span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:scale-105">
              <FontAwesomeIcon icon={faNewspaper} className="h-10 w-auto text-orange-500" />
              <span className="mt-3 text-2xl font-bold text-orange-500">+500</span>
              <span className="mt-2 text-sm text-neutral-400">مقالة منشورة</span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:scale-105">
              <FontAwesomeIcon icon={faPenNib} className="h-10 w-auto text-orange-500" />
              <span className="mt-3 text-2xl font-bold text-orange-500">+50</span>
              <span className="mt-2 text-sm text-neutral-400">كاتب خبير</span>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-300 hover:scale-105">
              <FontAwesomeIcon icon={faBookOpen} className="h-10 w-auto text-orange-500" />
              <span className="mt-3 text-2xl font-bold text-orange-500">+15</span>
              <span className="mt-2 text-sm text-neutral-400">تصنيف</span>
            </div>
          </div>

        </div>
      </section>

      <section className="border-y border-neutral-800 bg-[#111111] px-4 py-20 text-center">
        <div className="mx-auto max-w-6xl">

          <div className="flex items-center justify-center gap-3">
            <span className="h-8 w-1.5 rounded-sm bg-orange-500" />
            <h2 className="text-3xl font-extrabold text-orange-500 sm:text-4xl">قيمنا</h2>
            <span className="h-8 w-1.5 rounded-sm bg-orange-500" />
          </div>

          <p className="mt-4 text-base text-neutral-400">
            المبادئ التي توجه كل ما نقوم بإنشائه
          </p>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 transition-all duration-300 hover:border-orange-500/30 hover:bg-orange-500/10 ">
              <FontAwesomeIcon icon={faBullseye} className="h-10 w-auto text-orange-500" />
              <h3 className="mt-5 text-lg font-bold text-white">الجودة أولاً</h3>
              <p className="mt-2 text-sm text-neutral-400">محتوى مدروس ومكتوب بخبرة</p>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 transition-all duration-300 hover:border-orange-500/30 hover:bg-orange-500/10">
              <FontAwesomeIcon icon={faBolt} className="h-10 w-auto text-orange-500" />
              <h3 className="mt-5 text-lg font-bold text-white">تركيز عملي</h3>
              <p className="mt-2 text-sm text-neutral-400">أمثلة واقعية يمكنك تطبيقها اليوم</p>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 transition-all duration-300 hover:border-orange-500/30 hover:bg-orange-500/10">
              <FontAwesomeIcon icon={faHandshake} className="h-10 w-auto text-orange-500" />
              <h3 className="mt-5 text-lg font-bold text-white">المجتمع</h3>
              <p className="mt-2 text-sm text-neutral-400">تعلم مع آلاف المصورين</p>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 transition-all duration-300 hover:border-orange-500/30 hover:bg-orange-500/10">
              <FontAwesomeIcon icon={faArrowsRotate} className="h-10 w-auto text-orange-500" />
              <h3 className="mt-5 text-lg font-bold text-white">دائماً محدث</h3>
              <p className="mt-2 text-sm text-neutral-400">أحدث الاتجاهات وأفضل الممارسات</p>
            </div>

          </div>
        </div>
      </section>

      <section className="bg-neutral-950 px-4 py-20 text-center">
        <div className="mx-auto max-w-6xl">

          <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            فريقنا
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
            تعرف على كتابنا
          </h2>

          <p className="mt-4 text-lg text-neutral-400">
            فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
          </p>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {postsData.posts.map((post) => (
              <div
                key={post.id}
                className="group flex flex-col items-center rounded-2xl border border-neutral-800 bg-neutral-900 p-6 transition-all duration-300 hover:border-orange-500"
              >
                <div className="relative">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="h-24 w-24 rounded-full border-4 border-neutral-800 object-cover transition-all duration-300 group-hover:border-orange-500"
                  />
                  <span className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-neutral-900 bg-orange-500 text-white">
                    <FontAwesomeIcon icon={faCheck} className="h-3 w-auto" />
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-white">{post.author.name}</h3>
                <p className="mt-1 text-sm text-orange-500">{post.author.role}</p>

                <div className="mt-5 flex items-center gap-5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-400 transition-all duration-300 hover:bg-blue-400 hover:text-white">
                    <FontAwesomeIcon icon={faXTwitter} className="h-3.5 w-auto  " />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-400 transition-all duration-300 hover:bg-neutral-700 hover:text-white">
                    <FontAwesomeIcon icon={faGithub} className="h-3.5 w-auto" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-400 transition-all duration-300 hover:bg-blue-500 hover:text-white">
                    <FontAwesomeIcon icon={faLinkedinIn} className="h-3.5 w-auto  " />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-linear-to-br from-orange-600 to-amber-500 px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl">

          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            لديك أسئلة؟ دعنا نتحدث!
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-white/90">
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-neutral-900 px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-neutral-800"
            >
              <FontAwesomeIcon icon={faEnvelope} className="h-4 w-auto" />
              تواصل معنا
            </button>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:bg-white hover:text-neutral-900"
            >
              تصفح المقالات
            </Link>
          </div>

        </div>
      </section>
    </>
  )
}
