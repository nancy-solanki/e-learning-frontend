import { useRef } from 'react';
import CourseCard from './CourseCard';
import SectionHeading from './SectionHeading';
import type { Course } from '../data/homeData';

type CourseSectionProps = {
  title: string;
  detail: string;
  items: Course[];
  id?: string;
  viewAllHref: string;
};

export default function CourseSection({
  title,
  detail,
  items,
  id,
  viewAllHref,
}: CourseSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('[data-course-card]');
    track.scrollBy({
      left: direction * ((card?.offsetWidth ?? track.clientWidth) + 16),
      behavior: 'smooth',
    });
  };

  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16">
      <div className="mb-7 flex items-end justify-between gap-4">
        <SectionHeading title={title} detail={detail} />
        <a
          href={viewAllHref}
          className="mb-8 shrink-0 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-violet-700 transition hover:border-violet-300 hover:bg-violet-50"
        >
          View all
        </a>
      </div>
      <div className="group/carousel relative">
        {items.length > 2 && (
          <>
            <button
              type="button"
              aria-label="Previous courses"
              onClick={() => scroll(-1)}
              className="absolute left-2 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-xl text-slate-700 shadow-lg transition hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next courses"
              onClick={() => scroll(1)}
              className="absolute right-2 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-slate-200 bg-white/95 text-xl text-slate-700 shadow-lg transition hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300"
            >
              ›
            </button>
          </>
        )}
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label={title}
        >
          {items.map((course, index) => (
            <div
              key={course.id ?? `${course.title}-${index}`}
              data-course-card
              className="w-[min(82vw,280px)] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]"
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
