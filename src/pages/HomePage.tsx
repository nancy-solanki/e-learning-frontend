import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import CategoriesSection from '../features/home/components/CategoriesSection';
import CourseSection from '../features/home/components/CourseSection';
import HeroSection from '../features/home/components/HeroSection';
import InstructorCallout from '../features/home/components/InstructorCallout';
import TestimonialsSection from '../features/home/components/TestimonialsSection';
import { courses } from '../features/home/data/homeData';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main>
        <HeroSection />
        <div id="courses" className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <CourseSection
            title="Bestselling courses"
            detail="The courses learners can’t stop recommending."
            items={courses}
          />
          <CourseSection
            title="Popular in development"
            detail="Build the skills behind your next great idea."
            items={courses.filter((course) => course.category === 'Development')}
          />
        </div>
        <CategoriesSection />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <CourseSection
            title="Top rated courses"
            detail="Highly rated learning, across every subject."
            items={[...courses].reverse()}
          />
        </div>
        <TestimonialsSection />
        <InstructorCallout />
      </main>
      <SiteFooter />
    </div>
  );
}
