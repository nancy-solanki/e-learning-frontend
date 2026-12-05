import Icon from '../../../components/ui/Icon';

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#171323] text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_83%_45%,rgba(110,56,219,0.8),transparent_53%),linear-gradient(110deg,#171323_0%,#29203e_55%,#4c239c_100%)]" />
      <div className="absolute -right-28 top-10 -z-10 h-80 w-80 rounded-full border border-white/10 sm:h-[34rem] sm:w-[34rem]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-violet-100">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> Learning that moves you forward
          </span>
          <h1 className="mt-7 text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-6xl">
            Make your next skill your <span className="text-violet-300">next big thing.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Learn from people who do the work. Build practical skills, create more possibilities,
            and move your career forward at your own pace.
          </p>
          <form
            action="#courses"
            className="mt-8 flex max-w-xl overflow-hidden rounded-xl bg-white p-1.5 shadow-xl shadow-black/20"
          >
            <Icon name="search" className="ml-3 mt-2 h-5 w-5 shrink-0 text-slate-400" />
            <input
              name="q"
              aria-label="Search courses"
              placeholder="What do you want to learn?"
              className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
            <button className="rounded-lg bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-600">
              Explore
            </button>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-violet-100">
            <span className="mr-1 text-slate-300">Popular:</span>
            {['JavaScript', 'UX design', 'Python', 'Leadership', 'AI'].map((item) => (
              <a
                key={item}
                href="#courses"
                className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 transition hover:bg-white/15"
              >
                {item}
              </a>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/15 pt-7">
            <div>
              <p className="text-2xl font-bold">
                50M<span className="text-violet-300">+</span>
              </p>
              <p className="mt-1 text-xs text-slate-400">learners worldwide</p>
            </div>
            <div>
              <p className="text-2xl font-bold">
                200K<span className="text-violet-300">+</span>
              </p>
              <p className="mt-1 text-xs text-slate-400">expert-led courses</p>
            </div>
            <div>
              <p className="text-2xl font-bold">
                4.8<span className="text-violet-300">/5</span>
              </p>
              <p className="mt-1 text-xs text-slate-400">average learner rating</p>
            </div>
          </div>
        </div>
        <div className="relative mx-auto hidden w-full max-w-lg lg:block">
          <div className="absolute -inset-5 rounded-[2rem] bg-violet-400/20 blur-3xl" />
          <div className="relative rounded-[1.75rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85"
              alt="Learners collaborating around a laptop"
              className="aspect-[1.12/1] w-full rounded-[1.25rem] object-cover"
            />
            <div className="absolute -bottom-5 -left-8 rounded-2xl border border-slate-100 bg-white p-4 text-slate-900 shadow-xl">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-100 text-violet-700">
                  <Icon name="play" />
                </span>
                <div>
                  <p className="text-sm font-bold">Small steps. Real progress.</p>
                  <p className="mt-1 text-xs text-slate-500">Your next chapter starts here</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-5 top-7 rounded-xl border border-white/30 bg-white/95 px-4 py-3 text-slate-900 shadow-lg">
              <div className="flex items-center gap-2">
                <span className="text-amber-400">★★★★★</span>
                <span className="text-sm font-bold">4.8</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Loved by learners</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
