import { useRef } from 'react';
import CarouselControls from '../../../components/ui/CarouselControls';
import SectionHeading from './SectionHeading';
import { useCategories } from '../data/categories';
import CategoryCard from './CategoryCard';

const categoryArt = [
  { icon: '⌘', color: 'from-indigo-600 to-blue-500', image: 'photo-1518770660439-4636190af475' },
  { icon: '✳', color: 'from-fuchsia-600 to-violet-500', image: 'photo-1545235617-9465d2a55698' },
  { icon: '↗', color: 'from-amber-600 to-orange-400', image: 'photo-1521737711867-e3b97375f902' },
  { icon: '◉', color: 'from-cyan-700 to-teal-400', image: 'photo-1551288049-bebda4e38f71' },
  { icon: '◎', color: 'from-rose-600 to-pink-400', image: 'photo-1452587925148-ce544e77e70d' },
  { icon: '♫', color: 'from-violet-700 to-purple-400', image: 'photo-1511379938547-c1f69419868d' },
];

export default function CategoriesSection() {
  const { categories, loading, error, count, next, previous, goToPage } = useCategories();
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollCategories = (direction: -1 | 1) => {
    sliderRef.current?.scrollBy({ left: direction * 440, behavior: 'smooth' });
  };

  return (
    <section id="categories" className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Find your direction"
            title="Explore top categories"
            detail="Start with a subject you love. Find a course that takes you further."
          />
          {categories.length > 1 && (
            <CarouselControls
              previousLabel="Previous categories"
              nextLabel="Next categories"
              onPrevious={() => scrollCategories(-1)}
              onNext={() => scrollCategories(1)}
              className="mb-8"
            />
          )}
        </div>
        {loading && (
          <p className="text-sm text-slate-500" role="status">
            Loading categories…
          </p>
        )}
        {error && !categories.length && (
          <p className="text-sm text-slate-500" role="status">
            Categories are temporarily unavailable. Please try again later.
          </p>
        )}
        {!loading && !error && categories.length === 0 && (
          <p className="text-sm text-slate-500">No categories are available yet.</p>
        )}
        <div
          ref={sliderRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Course categories"
        >
          {categories.map((category, index) => {
            const art = categoryArt[index % categoryArt.length];
            return (
              <CategoryCard
                key={category.id}
                category={category}
                icon={art.icon}
                color={art.color}
                fallbackImage={art.image}
              />
            );
          })}
        </div>
        {!loading && count > 0 && (
          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="text-sm text-slate-500">{count} popular categories</span>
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
      </div>
    </section>
  );
}
