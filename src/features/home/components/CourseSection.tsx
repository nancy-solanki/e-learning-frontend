import { useState } from 'react';
import CourseCard from './CourseCard';
import SectionHeading from './SectionHeading';
import type { Course } from '../data/homeData';
import CarouselControls from '../../../components/ui/CarouselControls';

type CourseSectionProps = { title: string; detail: string; items: Course[]; id?: string };

export default function CourseSection({ title, detail, items, id }: CourseSectionProps) {
  const [offset, setOffset] = useState(0);
  const shown = items.length ? [...items.slice(offset), ...items.slice(0, offset)] : [];

  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16">
      <div className="mb-7 flex items-end justify-between gap-4">
        <SectionHeading title={title} detail={detail} />
        {items.length > 1 && (
          <CarouselControls
            previousLabel="Previous courses"
            nextLabel="Next courses"
            onPrevious={() => setOffset((offset + items.length - 1) % items.length)}
            onNext={() => setOffset((offset + 1) % items.length)}
            className="mb-8"
          />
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
