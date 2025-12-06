// app/about/page.tsx
import AboutSection from '@/components/AboutSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import NewsletterSection from '@/components/NewsletterSection';

// This file is a Server Component by default

export default function AboutPage() {
  return (
    <div className="container">
      {/* Reusing existing section components from the homepage */}
      <AboutSection />
      
      {/* Often, dedicated pages include related content */}
      <WhyChooseUsSection />
      <TestimonialsSection />
      
      <NewsletterSection />
    </div>
  );
}
