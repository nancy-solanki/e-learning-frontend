export type Course = {
  id?: string | number;
  title: string;
  instructor: string;
  rating: string;
  reviews: string;
  price: string;
  old: string;
  category: string;
  image: string;
  tag: string;
  progressStatus?: string;
};

export const testimonials = [
  {
    quote:
      'I went from never having written a line of code to landing my first developer role. The projects made all the difference.',
    name: 'Jennifer Walsh',
    role: 'Frontend developer',
    initials: 'JW',
    color: 'bg-rose-100 text-rose-700',
  },
  {
    quote:
      'The lessons fit around my full-time job. I built a portfolio I’m proud of and finally made the move into product design.',
    name: 'Marcus Lee',
    role: 'Product designer',
    initials: 'ML',
    color: 'bg-sky-100 text-sky-700',
  },
  {
    quote:
      'Clear explanations and real projects helped me put my new data skills to work straight away.',
    name: 'Priya Sharma',
    role: 'Data analyst',
    initials: 'PS',
    color: 'bg-emerald-100 text-emerald-700',
  },
];
