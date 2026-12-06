import { useMemo, useState } from 'react';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import CourseCard from '../features/home/components/CourseCard';
import { useCourseCollection } from '../features/home/data/courses';

export default function CoursesPage() {
  const params = new URLSearchParams(window.location.search);
  const bestSeller =
    params.get('is_best_seller') === 'true' || params.get('best_seller') === 'true';
  const popular = params.get('popular') === 'true';
  const { courses, count, next, previous, goToPage, loading, error } = useCourseCollection({
    ...(bestSeller ? { is_best_seller: true } : {}),
    ...(popular ? { popular: true } : {}),
  });
  const [search, setSearch] = useState('');
  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return courses;
    return courses.filter((course) =>
      [course.title, course.category, course.instructor].some((value) =>
        value.toLowerCase().includes(query)
      )
    );
  }, [courses, search]);
  const title = bestSeller
    ? 'Bestselling courses'
    : popular
      ? 'Popular courses'
      : 'Explore courses';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <a href="/" className="text-sm font-semibold text-violet-700 hover:text-violet-900">
          ← Home
        </a>
        <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
            <p className="mt-2 text-sm text-slate-500">Find your next course.</p>
          </div>
          <label className="w-full sm:max-w-sm">
            <span className="sr-only">Search courses</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search courses"
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-200"
            />
          </label>
        </div>
        {loading && <p className="mt-10 text-sm text-slate-500">Loading courses…</p>}
        {error && (
          <p className="mt-10 text-sm text-slate-500">Courses are temporarily unavailable.</p>
        )}
        {!loading && !error && filteredCourses.length === 0 && (
          <p className="mt-10 text-sm text-slate-500">No courses match your search.</p>
        )}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCourses.map((course, index) => (
            <CourseCard key={course.id ?? `${course.title}-${index}`} course={course} />
          ))}
        </div>
        {!loading && count > 0 && (
          <div className="mt-8 flex items-center justify-between gap-4">
            <span className="text-sm text-slate-500">{count} courses</span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={!previous}
                onClick={() => goToPage(previous)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={!next}
                onClick={() => goToPage(next)}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
