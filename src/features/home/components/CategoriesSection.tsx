import Icon from '../../../components/ui/Icon';
import SectionHeading from './SectionHeading';
import { useCategories } from '../data/categories';

const categoryArt = [
  { icon: '⌘', color: 'from-indigo-600 to-blue-500', image: 'photo-1518770660439-4636190af475' },
  { icon: '✳', color: 'from-fuchsia-600 to-violet-500', image: 'photo-1545235617-9465d2a55698' },
  { icon: '↗', color: 'from-amber-600 to-orange-400', image: 'photo-1521737711867-e3b97375f902' },
  { icon: '◉', color: 'from-cyan-700 to-teal-400', image: 'photo-1551288049-bebda4e38f71' },
  { icon: '◎', color: 'from-rose-600 to-pink-400', image: 'photo-1452587925148-ce544e77e70d' },
  { icon: '♫', color: 'from-violet-700 to-purple-400', image: 'photo-1511379938547-c1f69419868d' },
];

export default function CategoriesSection() {
  const { categories, loading, error } = useCategories();

  return (
    <section id="categories" className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Find your direction"
          title="Explore top categories"
          detail="Start with a subject you love. Find a course that takes you further."
        />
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
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category, index) => {
            const art = categoryArt[index % categoryArt.length];
            const image = category.image || art.image;
            return (
              <a
                key={category.id}
                href={`/category/${category.slug}`}
                className="group relative isolate flex min-h-52 flex-col justify-end overflow-hidden rounded-2xl p-4 text-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={
                    image.startsWith('http')
                      ? image
                      : `https://images.unsplash.com/${image}?auto=format&fit=crop&w=500&q=70`
                  }
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-t ${art.color} opacity-85 transition group-hover:opacity-95`}
                />
                <span className="mb-auto grid h-10 w-10 place-items-center rounded-xl border border-white/30 bg-white/15 text-2xl font-medium backdrop-blur">
                  {art.icon}
                </span>
                <h3 className="mt-5 text-base font-bold">{category.name}</h3>
                {category.description && (
                  <p className="mt-1 text-xs leading-5 text-white/85">{category.description}</p>
                )}
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold">
                  Explore <Icon name="arrow" className="h-3.5 w-3.5" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
