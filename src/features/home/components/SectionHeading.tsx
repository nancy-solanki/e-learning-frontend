type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  detail: string;
  centered?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  detail,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? 'mx-auto mb-10 max-w-2xl text-center' : 'mb-8'}>
      {eyebrow && (
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-700">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">{detail}</p>
    </div>
  );
}
