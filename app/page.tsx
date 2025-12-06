// app/page.tsx
import HeroSection from '@/components/HeroSection';
import ProductGrid from '@/components/ProductGrid';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import WhyChooseUsSection from '@/components/WhyChooseUsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import NewsletterSection from '@/components/NewsletterSection';

// --- MOCK PRODUCT DATA (Server-side data) ---
const mockProducts = [
    { 
      id: "1", name: "Midnight Oud", price: 129.99, 
      description: "A mysterious blend of oud, amber, and sandalwood.", 
      stock: 5, maxStock: 25, 
      imageUrl: "https://images.unsplash.com/photo-1590736969955-1d0c72c4222f?auto=format&fit=crop&w=500&q=80" 
    },
    { 
      id: "2", name: "Amber Rose", price: 149.99, 
      description: "A floral masterpiece with amber & rose.", 
      stock: 12, maxStock: 25, 
      imageUrl: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=500&q=80" 
    },
    { 
      id: "3", name: "Ocean Breeze", price: 119.99, 
      description: "Fresh aquatic notes with sea salt.", 
      stock: 8, maxStock: 25, 
      imageUrl: "https://images.unsplash.com/photo-1595425877381-1d8db2e9f0c8?auto=format&fit=crop&w=500&q=80" 
    },
    { 
      id: "4", name: "Velvet Vanilla", price: 139.99, 
      description: "Warm vanilla with caramel hints.", 
      stock: 0, maxStock: 25, // Sold Out
      imageUrl: "https://images.unsplash.com/photo-1615634260167-46a2ebf8b557?auto=format&fit=crop&w=500&q=80" 
    },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductGrid products={mockProducts} />
      <AboutSection />
      <ContactSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <NewsletterSection />
    </>
  );
}