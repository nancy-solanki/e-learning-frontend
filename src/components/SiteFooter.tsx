export default function SiteFooter() {
  return (
    <footer className="border-t border-[#e8e5f0] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-7 text-sm text-[#64748b] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>© {new Date().getFullYear()} Learninfy</span>
        <span>Learn at your own pace, grow every day.</span>
      </div>
    </footer>
  );
}
