import type { ReactNode } from 'react';

export type IconName = 'search' | 'arrow' | 'award' | 'play' | 'quote';

const paths: Record<IconName, ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  arrow: <path d="M7 17 17 7M7 7h10v10" />,
  award: (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="m8.2 13.5-1 8.5 4.8-3 4.8 3-1-8.5" />
    </>
  ),
  play: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8 6 4-6 4z" />
    </>
  ),
  quote: (
    <>
      <path d="M3 21c3 0 5-2 5-6V5H2v8h4c0 3-1 5-3 6zm13 0c3 0 5-2 5-6V5h-6v8h4c0 3-1 5-3 6z" />
    </>
  ),
};

export default function Icon({
  name,
  className = 'h-5 w-5',
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
