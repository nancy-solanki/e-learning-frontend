import { useMemo, useState } from 'react';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import CourseCard from '../features/home/components/CourseCard';
import { useCourseCollection } from '../features/home/data/courses';

type Filter = 'all' | 'in-progress' | 'completed';

export default function MyLearningPage() {
  const { courses, count, next, previous, goToPage, loading, error } = useCourseCollection({
    enrolled: true,
  });
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const visibleCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesSearch = [course.title, course.category, course.instructor].some((value) =>
        value.toLowerCase().includes(query)
      );
      const status = course.progressStatus?.toLowerCase().replaceAll('_', '-');
      const matchesFilter =
        filter === 'all' ||
        (filter === 'completed' && status === 'completed') ||
        (filter === 'in-progress' && status !== 'completed');
      return matchesSearch && matchesFilter;
    });
  }, [courses, filter, search]);
  const filters: [Filter, string][] = [
    ['all', 'All courses'],
    ['in-progress', 'In progress'],
    ['completed', 'Completed'],
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <SiteHeader />
      <main className="mx-auto min-h-[70vh] max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <a href="/" className="text-sm font-semibold text-violet-700 hover:text-violet-900">
          ← Home
        </a>
        <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">My Learning</h1>
            <p className="mt-2 text-sm text-slate-500">Continue learning at your own pace.</p>
          </div>
          <label className="w-full sm:max-w-sm">
            <span className="sr-only">Search enrolled courses</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your courses"
              className="h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-200"
            />
          </label>
        </div>
        <div className="mt-7 flex flex-wrap gap-2" aria-label="Filter enrolled courses">
          {filters.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === value ? 'bg-violet-700 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-violet-300'}`}
            >
              {label}
            </button>
          ))}
        </div>
        {loading && <p className="mt-10 text-sm text-slate-500">Loading your courses…</p>}
        {error && (
          <p className="mt-10 text-sm text-slate-500">Your courses are temporarily unavailable.</p>
        )}
        {!loading && !error && visibleCourses.length === 0 && (
          <p className="mt-10 text-sm text-slate-500">
            {courses.length
              ? 'No enrolled courses match those filters.'
              : 'You have no enrolled courses yet.'}
          </p>
        )}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCourses.map((course, index) => (
            <CourseCard key={course.id ?? `${course.title}-${index}`} course={course} />
          ))}
        </div>
        {!loading && count > 0 && (
          <div className="mt-8 flex items-center justify-between gap-4">
            <span className="text-sm text-slate-500">{count} enrolled courses</span>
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
