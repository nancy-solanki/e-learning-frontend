export type Course = {
  title: string;
  instructor: string;
  rating: string;
  reviews: string;
  price: string;
  old: string;
  category: string;
  image: string;
  tag: string;
};

export const courses: Course[] = [
  {
    title: 'The Complete Web Developer Bootcamp',
    instructor: 'Sarah Mitchell',
    rating: '4.9',
    reviews: '12.4k',
    price: '$89.99',
    old: '$129.99',
    category: 'Development',
    image: 'photo-1498050108023-c5249f4df085',
    tag: 'Bestseller',
  },
  {
    title: 'React & TypeScript: Build Modern Apps',
    instructor: 'Daniel Kim',
    rating: '4.8',
    reviews: '8.2k',
    price: '$74.99',
    old: '$109.99',
    category: 'Development',
    image: 'photo-1516321318423-f06f85e504b3',
    tag: 'Bestseller',
  },
  {
    title: 'Python for Data Science & AI',
    instructor: 'Alex Thompson',
    rating: '4.9',
    reviews: '9.6k',
    price: '$94.99',
    old: '$139.99',
    category: 'Data science',
    image: 'photo-1551288049-bebda4e38f71',
    tag: 'Popular',
  },
  {
    title: 'UX Design: From Idea to Prototype',
    instructor: 'Jamie Chen',
    rating: '4.7',
    reviews: '6.1k',
    price: '$69.99',
    old: '$99.99',
    category: 'Design',
    image: 'photo-1561070791-2526d30994b5',
    tag: 'New',
  },
  {
    title: 'The Complete Digital Marketing Course',
    instructor: 'Morgan Blake',
    rating: '4.8',
    reviews: '5.8k',
    price: '$79.99',
    old: '$119.99',
    category: 'Business',
    image: 'photo-1460925895917-afdab827c52f',
    tag: 'Bestseller',
  },
];

export const categories = [
  {
    name: 'Development',
    detail: 'Build websites, apps & software',
    icon: '⌘',
    color: 'from-indigo-600 to-blue-500',
    image: 'photo-1518770660439-4636190af475',
  },
  {
    name: 'Design',
    detail: 'Create experiences people love',
    icon: '✳',
    color: 'from-fuchsia-600 to-violet-500',
    image: 'photo-1545235617-9465d2a55698',
  },
  {
    name: 'Business',
    detail: 'Grow your skills and career',
    icon: '↗',
    color: 'from-amber-600 to-orange-400',
    image: 'photo-1521737711867-e3b97375f902',
  },
  {
    name: 'Data science',
    detail: 'Turn data into decisions',
    icon: '◉',
    color: 'from-cyan-700 to-teal-400',
    image: 'photo-1551288049-bebda4e38f71',
  },
  {
    name: 'Photography',
    detail: 'Capture a new perspective',
    icon: '◎',
    color: 'from-rose-600 to-pink-400',
    image: 'photo-1452587925148-ce544e77e70d',
  },
  {
    name: 'Music',
    detail: 'Find your sound and rhythm',
    icon: '♫',
    color: 'from-violet-700 to-purple-400',
    image: 'photo-1511379938547-c1f69419868d',
  },
];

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
