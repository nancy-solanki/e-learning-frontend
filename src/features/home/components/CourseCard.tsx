import type { Course } from '../data/homeData';

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10">
      <a href="/auth/sign-up" className="block" aria-label={`Explore ${course.title}`}>
        <div className="relative aspect-[1.62/1] overflow-hidden bg-slate-100">
          <img
            src={`https://images.unsplash.com/${course.image}?auto=format&fit=crop&w=720&q=80`}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-violet-800 shadow-sm">
            {course.tag}
          </span>
        </div>
        <div className="p-4">
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-violet-700">
            {course.category}
          </p>
          <h3 className="line-clamp-2 min-h-12 text-[15px] font-bold leading-6 text-slate-900">
            {course.title}
          </h3>
          <p className="mt-1 text-xs text-slate-500">{course.instructor}</p>
          <div className="mt-3 flex items-center gap-1.5 text-sm">
            <span className="font-bold text-amber-700">{course.rating}</span>
            <span className="tracking-tight text-amber-400" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
            <span className="text-xs text-slate-400">({course.reviews})</span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="text-base font-bold text-slate-900">{course.price}</span>
            <span className="text-xs text-slate-400 line-through">{course.old}</span>
          </div>
        </div>
      </a>
    </article>
  );
}
