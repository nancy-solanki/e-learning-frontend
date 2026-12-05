import Icon from '../../../components/ui/Icon';
import SectionHeading from './SectionHeading';
import { categories } from '../data/homeData';

export default function CategoriesSection() {
  return (
    <section id="categories" className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Find your direction"
          title="Explore top categories"
          detail="Start with a subject you love. Find a course that takes you further."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <a
              key={category.name}
              href="#courses"
              className="group relative isolate flex min-h-52 flex-col justify-end overflow-hidden rounded-2xl p-4 text-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=500&q=70`}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
              <div
                className={`absolute inset-0 -z-10 bg-gradient-to-t ${category.color} opacity-85 transition group-hover:opacity-95`}
              />
              <span className="mb-auto grid h-10 w-10 place-items-center rounded-xl border border-white/30 bg-white/15 text-2xl font-medium backdrop-blur">
                {category.icon}
              </span>
              <h3 className="mt-5 text-base font-bold">{category.name}</h3>
              <p className="mt-1 text-xs leading-5 text-white/85">{category.detail}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold">
                Explore <Icon name="arrow" className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
