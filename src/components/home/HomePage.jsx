import { Link } from 'react-router'

export default function HomePage() {
  return (
    <main className="flex-1 overflow-hidden bg-[#f7f8f4] text-slate-900">
      <section
        aria-labelledby="home-title"
        className="relative isolate"
      >
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-20 -z-10 h-80 w-80 rounded-full bg-amber-200/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full bg-emerald-200/50 blur-3xl"
        />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-semibold text-emerald-800">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
              A blog for curious minds
            </p>
            <h1
              id="home-title"
              className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl"
            >
              A little space for{' '}
              <span className="text-emerald-700">big ideas.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Slow down, find a fresh perspective, and enjoy stories worth
              sharing. Pull up a chair and see what catches your attention.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/blog"
                className="rounded-full bg-slate-900 px-7 py-3.5 text-center font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Explore the blog
              </Link>
              <Link
                to="/login"
                className="rounded-full border border-slate-300 bg-white/80 px-7 py-3.5 text-center font-semibold text-slate-800 transition hover:border-slate-500 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Log in
              </Link>
            </div>
            <p className="mt-5 text-sm text-slate-500">
              New here? Explore the blog to get started.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div
              aria-hidden="true"
              className="absolute -right-5 -top-5 h-24 w-24 rounded-3xl bg-amber-300 sm:-right-7 sm:-top-7"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full bg-emerald-300 sm:-bottom-7 sm:-left-7"
            />
            <article className="relative rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-slate-900/10 sm:p-9">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-amber-900">
                  Take a moment
                </span>
                <span aria-hidden="true" className="text-2xl text-emerald-700">
                  +
                </span>
              </div>
              <div
                aria-hidden="true"
                className="my-8 flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-100 via-teal-50 to-amber-100 sm:h-52"
              >
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/80 bg-white/60">
                  <span className="text-6xl text-emerald-800">*</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-emerald-800">
                YOUR NEXT GOOD READ
              </p>
              <h2 className="mt-2 text-2xl font-bold leading-snug sm:text-3xl">
                There&apos;s always something new to discover.
              </h2>
              <p className="mt-3 leading-7 text-slate-600">
                Browse thoughtful posts, follow a trail of ideas, and join the
                conversation.
              </p>
              <Link
                to="/blog"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-950 hover:underline"
              >
                Find your next read
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section
        aria-label="What you can do"
        className="border-t border-slate-200/80 bg-white/70"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-3 md:py-12">
          <article>
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-800">
              01
            </p>
            <h2 className="mt-2 text-lg font-bold">Find a fresh perspective</h2>
            <p className="mt-2 leading-6 text-slate-600">
              Browse posts and follow the topics that make you curious.
            </p>
          </article>
          <article>
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-800">
              02
            </p>
            <h2 className="mt-2 text-lg font-bold">Make time to read</h2>
            <p className="mt-2 leading-6 text-slate-600">
              Settle in with a clean, comfortable place to enjoy each story.
            </p>
          </article>
          <article>
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-800">
              03
            </p>
            <h2 className="mt-2 text-lg font-bold">Join the conversation</h2>
            <p className="mt-2 leading-6 text-slate-600">
              Share what you think and connect through the comments.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}
