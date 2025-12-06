// app/contact/page.tsx
import ContactSection from '@/components/ContactSection';
import NewsletterSection from '@/components/NewsletterSection';

// This file is a Server Component by default

export default function ContactPage() {
  return (
    <div className="container">
      <ContactSection />
      <NewsletterSection />
    </div>
  );
}