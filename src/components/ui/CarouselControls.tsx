type CarouselControlsProps = {
  onPrevious: () => void;
  onNext: () => void;
  previousLabel: string;
  nextLabel: string;
  className?: string;
};

export default function CarouselControls({
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
  className = '',
}: CarouselControlsProps) {
  const buttonClass =
    'grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-lg text-slate-700 transition hover:border-violet-300 hover:text-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300';

  return (
    <div className={`hidden gap-2 sm:flex ${className}`}>
      <button type="button" aria-label={previousLabel} onClick={onPrevious} className={buttonClass}>
        ‹
      </button>
      <button type="button" aria-label={nextLabel} onClick={onNext} className={buttonClass}>
        ›
      </button>
    </div>
  );
}
