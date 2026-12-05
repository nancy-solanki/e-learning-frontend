import Icon from '../../../components/ui/Icon';
import SectionHeading from './SectionHeading';
import { testimonials } from '../data/homeData';

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Learner stories"
          title="A little learning goes a long way"
          detail="Real people. New skills. Fresh possibilities."
          centered
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7"
            >
              <Icon name="quote" className="h-7 w-7 text-violet-600" />
              <div
                className="mt-4 text-sm tracking-[0.18em] text-amber-400"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">“{item.quote}”</p>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                <span
                  className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold ${item.color}`}
                >
                  {item.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
