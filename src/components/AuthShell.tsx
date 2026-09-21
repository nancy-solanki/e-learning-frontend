import type { ReactNode } from 'react';

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-white text-[#172033]">
      <div className="grid min-h-screen lg:grid-cols-[minmax(480px,48%)_1fr]">
        <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-20">
          <div className="w-full max-w-[398px]">
            <a
              className="mb-10 inline-flex items-center gap-2 text-sm text-[#64748b] hover:text-[#5d2ed1]"
              href="/"
            >
              <span aria-hidden="true" className="text-xl leading-none">
                ←
              </span>
              Back to home
            </a>
            <div className="mb-10 flex items-center gap-2.5 text-[#111827]">
              <span aria-hidden="true" className="text-3xl">
                ◈
              </span>
              <span className="text-[22px] font-bold tracking-[-0.03em]">Learninfy</span>
            </div>
            <header className="mb-7">
              <h1 className="text-[25px] font-bold tracking-[-0.03em] text-[#111827]">{title}</h1>
              <p className="mt-1.5 text-[15px] text-[#64748b]">{subtitle}</p>
            </header>
            {children}
          </div>
        </section>
        <section className="relative hidden min-h-[360px] items-center overflow-hidden rounded-t-[14px] bg-gradient-to-br from-[#211c33] via-[#2d2050] to-[#4c22b7] px-8 py-16 text-white lg:flex lg:min-h-0 lg:rounded-l-[14px] lg:rounded-tr-none lg:px-24">
          <div className="absolute -right-20 -top-24 size-80 rounded-full bg-[#7c3aed]/20 blur-3xl" />
          <div className="relative mx-auto w-full max-w-[470px]">
            <h2 className="text-[28px] font-bold tracking-[-0.03em] sm:text-[30px]">
              Keep learning, keep growing
            </h2>
            <ul className="mt-5 space-y-4 text-[15px] text-[#e6d9ff]">
              {[
                'Access expert-led courses',
                'Learn at your own pace, on any device',
                'Earn certificates of completion',
                'Join a community of learners',
              ].map((item) => (
                <li className="flex items-start gap-3" key={item}>
                  <span className="mt-0.5 text-[#c7a8ff]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

export function FormMessage({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return (
    <p
      className={`text-center text-sm ${error ? 'text-red-600' : 'text-[#64748b]'}`}
      role={error ? 'alert' : 'status'}
    >
      {children}
    </p>
  );
}
