import Icon from '../../../components/ui/Icon';

export default function InstructorCallout() {
  return (
    <section
      id="teach"
      className="relative isolate overflow-hidden bg-violet-950 px-5 py-16 text-center text-white sm:px-8 sm:py-20"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_50%,rgba(124,58,237,0.7),transparent_52%),linear-gradient(110deg,#261449,#171323)]" />
      <div className="mx-auto max-w-3xl">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-white/20 bg-white/10 text-violet-200">
          <Icon name="award" />
        </span>
        <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
          Bring what you know to the world.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-violet-100/80 sm:text-base">
          Share your expertise, teach on your terms, and help learners everywhere take their next
          step.
        </p>
        <a
          href="/auth/sign-up"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-violet-800 transition hover:bg-violet-50"
        >
          Become an instructor <Icon name="arrow" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
