type BrandProps = { tone?: 'light' | 'dark'; compact?: boolean };

export default function Brand({ tone = 'light', compact = false }: BrandProps) {
  const isDark = tone === 'dark';
  return (
    <a
      href="/"
      aria-label="LEarnify home"
      className={`inline-flex shrink-0 items-center gap-2.5 ${isDark ? 'text-white' : 'text-slate-900'}`}
    >
      <span
        className={`grid h-9 w-9 place-items-center rounded-xl ${isDark ? 'bg-violet-600 text-violet-100' : 'bg-violet-100 text-violet-700'}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
        >
          <path d="m2 9 10-5 10 5-10 5L2 9Z" />
          <path d="M6 11v5c3.5 3 8.5 3 12 0v-5M22 9v6" />
        </svg>
      </span>
      {!compact && <span className="text-xl font-extrabold tracking-tight">LEarnify</span>}
    </a>
  );
}
