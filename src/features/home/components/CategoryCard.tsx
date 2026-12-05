import Icon from '../../../components/ui/Icon';
import type { Category } from '../data/categories';
import { getImageSource, toImageUrl } from './categoryImage';

type CategoryCardProps = {
  category: Category;
  icon: string;
  color: string;
  fallbackImage: string;
};

export default function CategoryCard({ category, icon, color, fallbackImage }: CategoryCardProps) {
  const image =
    getImageSource(category.thumbnail, '') || getImageSource(category.image, fallbackImage);

  return (
    <a
      key={category.id}
      href={`/category/${category.slug}`}
      aria-label={`Explore ${category.name}`}
      className="group relative isolate flex min-h-52 w-[min(78vw,220px)] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl p-4 text-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:w-[210px] lg:w-[calc((100%-5*1rem)/6)]"
    >
      <img
        src={toImageUrl(image)}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-110"
      />
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-t ${color} opacity-85 transition group-hover:opacity-95`}
      />
      <span className="mb-auto grid h-10 w-10 place-items-center rounded-xl border border-white/30 bg-white/15 text-2xl font-medium backdrop-blur">
        {icon}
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
}
