'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import ProductOverview from '@/components/ProductOverview';
import Features from '@/components/Features';
import ProductDemo from '@/components/ProductDemo';
import AISection from '@/components/AISection';
import Testimonials from '@/components/Testimonials';
import Integrations from '@/components/Integrations';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <TrustBar />
      <ProductOverview />
      <Features />
      <ProductDemo />
      <AISection />
      <Testimonials />
      <Integrations />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
