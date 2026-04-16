import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CTABanner from "@/components/CTABanner";
import VideoSection from "@/components/VideoSection";
import GallerySection from "@/components/GallerySection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CTABanner />
      <VideoSection />
      <GallerySection />
      <AboutSection />
      <TestimonialsSection />
      <NewsletterSection />
      <Footer />
    </main>
  );
}
