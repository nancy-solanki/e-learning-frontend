import { useCategories } from '../features/home/data/categories';

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-white">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link}>
            <a href="#categories" className="text-sm text-slate-400 transition hover:text-white">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  const { categories } = useCategories();

  return (
    <footer className="bg-[#17191f] text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <a href="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600 text-violet-100">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" />
                  <path d="M6 11v5c3.5 3 8.5 3 12 0v-5" />
                </svg>
              </span>
              <span className="text-xl font-extrabold tracking-tight">LEarnify</span>
            </a>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Make room for what’s next. Learn practical skills from people who know their craft.
            </p>
            <div className="mt-5 flex gap-2">
              {['in', '𝕏', '◎', '▶'].map((item, i) => (
                <a
                  key={item}
                  href="#"
                  aria-label={['LinkedIn', 'X', 'Instagram', 'YouTube'][i]}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold text-slate-300 transition hover:bg-violet-600 hover:text-white"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
          <FooterColumn title="Explore" links={categories.map((category) => category.name)} />
          <FooterColumn
            title="LEarnify"
            links={['About us', 'Careers', 'Become an instructor', 'Blog']}
          />
          <FooterColumn
            title="Support"
            links={['Help center', 'Contact us', 'Accessibility', 'Terms & privacy']}
          />
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} LEarnify, Inc. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-4 w-4"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
              </svg>{' '}
              English
            </span>
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
