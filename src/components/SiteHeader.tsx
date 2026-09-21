import { clearTokens, apiClient } from '../lib/api';
import ENDPOINTS from '../config/endpoints';
import { isAuthenticated } from '../routes/middleware';

export default function SiteHeader() {
  const authenticated = isAuthenticated();
  const signOut = async () => {
    const refresh = localStorage.getItem('learninfy_refresh_token');
    try {
      if (refresh) await apiClient.post(ENDPOINTS.AUTH.SIGN_OUT, { refresh_token: refresh });
    } finally {
      clearTokens();
      window.location.assign('/auth/sign-in');
    }
  };

  return (
    <header className="border-b border-[#e8e5f0] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-8">
        <a href="/" className="flex items-center gap-2 text-[#111827]">
          <span className="text-2xl text-[#5d2ed1]" aria-hidden="true">
            ◈
          </span>
          <span className="text-xl font-bold tracking-[-0.03em]">Learninfy</span>
        </a>
        <nav className="flex items-center gap-5 text-sm font-semibold text-[#64748b]">
          <a href="/" className="hidden hover:text-[#5d2ed1] sm:inline">
            Explore courses
          </a>
          {authenticated ? (
            <>
              <a href="/profile" className="rounded-lg px-3 py-2 text-[#5d2ed1] hover:bg-[#f1edff]">
                My profile
              </a>
              <button
                onClick={signOut}
                className="rounded-lg border border-[#d4dbe5] px-3 py-2 hover:border-[#5d2ed1]"
              >
                Sign out
              </button>
            </>
          ) : (
            <a
              href="/auth/sign-in"
              className="rounded-lg bg-[#5d2ed1] px-4 py-2 text-white hover:bg-[#4d24b7]"
            >
              Sign in
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
