import { useState } from 'react';
import { apiClient } from '../lib/api';
import ENDPOINTS from '../config/endpoints';
import { useCategories } from '../features/home/data/categories';
import { clearAuthSession, useAuthSession } from '../features/auth/useAuthSession';

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-4 w-4"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

export default function SiteHeader() {
  const { authenticated } = useAuthSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const { categories, loading: categoriesLoading } = useCategories();
  const signOut = async () => {
    try {
      await apiClient.post(ENDPOINTS.AUTH.SIGN_OUT);
    } finally {
      clearAuthSession();
      window.location.assign('/auth/sign-in');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-5 px-5 sm:px-8 lg:px-10">
        <a
          href="/"
          className="flex shrink-0 items-center gap-2.5 text-slate-900"
          aria-label="LEarnify home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-100 text-violet-700">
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
          <span className="text-xl font-extrabold tracking-tight">LEarnify</span>
        </a>
        <div className="relative hidden shrink-0 md:block">
          <button
            type="button"
            aria-expanded={categoriesOpen}
            aria-haspopup="true"
            onClick={() => setCategoriesOpen((open) => !open)}
            onBlur={(event) => {
              if (!event.currentTarget.parentElement?.contains(event.relatedTarget)) {
                setCategoriesOpen(false);
              }
            }}
            className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-violet-700"
          >
            Categories <span aria-hidden="true">⌄</span>
          </button>
          {categoriesOpen && (
            <div className="absolute left-0 top-full z-50 mt-3 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-xl">
              {categoriesLoading && (
                <p className="px-4 py-3 text-sm text-slate-500">Loading categories…</p>
              )}
              {!categoriesLoading && categories.length === 0 && (
                <p className="px-4 py-3 text-sm text-slate-500">No categories available</p>
              )}
              {categories.map((category) => (
                <a
                  key={category.id}
                  href={`/category/${category.slug}`}
                  className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-violet-50 hover:text-violet-700"
                >
                  {category.name}
                </a>
              ))}
            </div>
          )}
        </div>
        <form
          action="#courses"
          className="hidden min-w-32 flex-1 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-400 transition focus-within:border-violet-400 focus-within:bg-white md:flex"
        >
          <SearchIcon />
          <input
            name="q"
            aria-label="Search courses"
            placeholder="Search for anything"
            className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </form>
        <nav
          className="ml-auto hidden items-center gap-5 text-sm font-medium text-slate-600 lg:flex"
          aria-label="Main navigation"
        >
          <a href="/" className="hover:text-violet-700">
            Home
          </a>
          <a href="#teach" className="whitespace-nowrap hover:text-violet-700">
            Teach on LEarnify
          </a>
          {authenticated ? (
            <>
              <a href="/profile" className="hover:text-violet-700">
                My profile
              </a>
              <button
                onClick={signOut}
                className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white transition hover:bg-violet-800"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <a href="/auth/sign-in" className="hover:text-violet-700">
                Log in
              </a>
              <a
                href="/auth/sign-up"
                className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white transition hover:bg-violet-800"
              >
                Sign up
              </a>
            </>
          )}
        </nav>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="ml-auto grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-5 w-5"
          >
            {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden"
        >
          <form
            action="#courses"
            className="mb-3 flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-slate-400"
          >
            <SearchIcon />
            <input
              name="q"
              aria-label="Search courses"
              placeholder="Search courses"
              className="w-full text-sm outline-none"
            />
          </form>
          <div className="grid gap-1 text-sm font-medium text-slate-700">
            <a className="rounded-lg px-3 py-2.5 hover:bg-slate-50" href="/">
              Home
            </a>
            <a className="rounded-lg px-3 py-2.5 hover:bg-slate-50" href="#categories">
              Categories
            </a>
            {categories.map((category) => (
              <a
                key={category.id}
                className="rounded-lg px-6 py-2 text-slate-500 hover:bg-slate-50 hover:text-violet-700"
                href={`/category/${category.slug}`}
              >
                {category.name}
              </a>
            ))}
            <a className="rounded-lg px-3 py-2.5 hover:bg-slate-50" href="#teach">
              Teach on LEarnify
            </a>
            {authenticated ? (
              <>
                <a className="rounded-lg px-3 py-2.5 hover:bg-slate-50" href="/profile">
                  My profile
                </a>
                <button
                  onClick={signOut}
                  className="rounded-lg px-3 py-2.5 text-left hover:bg-slate-50"
                >
                  Sign out
                </button>
              </>
            ) : (
              <div className="mt-2 flex gap-2 border-t border-slate-100 pt-3">
                <a
                  href="/auth/sign-in"
                  className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-center"
                >
                  Log in
                </a>
                <a
                  href="/auth/sign-up"
                  className="flex-1 rounded-lg bg-violet-700 px-3 py-2.5 text-center text-white"
                >
                  Sign up
                </a>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
