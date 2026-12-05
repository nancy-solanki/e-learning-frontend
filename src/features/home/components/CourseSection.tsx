import { useState } from 'react';
import CourseCard from './CourseCard';
import SectionHeading from './SectionHeading';
import type { Course } from '../data/homeData';

type CourseSectionProps = { title: string; detail: string; items: Course[]; id?: string };

export default function CourseSection({ title, detail, items, id }: CourseSectionProps) {
  const [offset, setOffset] = useState(0);
  const shown = items.length ? [...items.slice(offset), ...items.slice(0, offset)] : [];

  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16">
      <div className="mb-7 flex items-end justify-between gap-4">
        <SectionHeading title={title} detail={detail} />
        {items.length > 1 && (
          <div className="mb-8 hidden gap-2 sm:flex">
            <button
              aria-label="Previous courses"
              onClick={() => setOffset((offset + items.length - 1) % items.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 hover:border-violet-300 hover:text-violet-700"
            >
              ‹
            </button>
            <button
              aria-label="Next courses"
              onClick={() => setOffset((offset + 1) % items.length)}
              className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-700 hover:border-violet-300 hover:text-violet-700"
            >
              ›
            </button>
          </div>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {shown.map((course) => (
          <CourseCard key={course.title} course={course} />
        ))}
      </div>
    </section>
  );
}
