import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';
import CategoriesSection from '../features/home/components/CategoriesSection';
import CourseSection from '../features/home/components/CourseSection';
import HeroSection from '../features/home/components/HeroSection';
import InstructorCallout from '../features/home/components/InstructorCallout';
import TestimonialsSection from '../features/home/components/TestimonialsSection';
import { useHomeCourses } from '../features/home/data/courses';
import { useAuthSession } from '../features/auth/useAuthSession';

export default function HomePage() {
  const { authenticated, loading: authLoading } = useAuthSession();
  const { popular, bestSellers, enrolled, loading, error } = useHomeCourses(authenticated);
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />
      <main>
        <HeroSection />
        <div id="courses" className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {authenticated && !authLoading && !loading && enrolled.length > 0 && (
            <CourseSection
              title="My Learning"
              detail="Pick up where you left off in your enrolled courses."
              items={enrolled}
              viewAllHref="/my-learning"
            />
          )}
          <CourseSection
            title="Bestselling courses"
            detail="The courses learners can’t stop recommending."
            items={bestSellers}
            viewAllHref="/courses?is_best_seller=true"
          />
          <CourseSection
            title="Popular courses"
            detail="Explore courses learners are enjoying right now."
            items={popular}
            viewAllHref="/courses?popular=true"
          />
          {loading && <p className="pb-8 text-sm text-slate-500">Loading courses…</p>}
          {error && (
            <p className="pb-8 text-sm text-slate-500">Courses are temporarily unavailable.</p>
          )}
        </div>
        <CategoriesSection />
        <TestimonialsSection />
        <InstructorCallout />
      </main>
      <SiteFooter />
    </div>
  );
}
