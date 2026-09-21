import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#f7f7fb] text-[#172033]">
      <SiteHeader />
      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-6 py-28 text-center">
        <span className="rounded-full bg-[#eee9ff] px-4 py-2 text-sm font-semibold text-[#5d2ed1]">
          Your learning journey starts here
        </span>
        <h1 className="mt-7 text-5xl font-bold tracking-[-0.05em] text-[#111827] sm:text-7xl">
          E-learning platform
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#64748b]">
          Learn from experts, build practical skills, and grow at your own pace with a learning
          experience made for you.
        </p>
        <button className="mt-10 rounded-lg bg-[#5d2ed1] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#5d2ed1]/20 hover:bg-[#4d24b7]">
          Explore courses
        </button>
      </section>
      <SiteFooter />
    </main>
  );
}
