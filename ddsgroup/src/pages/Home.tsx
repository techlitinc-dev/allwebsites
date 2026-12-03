import Hero from '@/sections/Hero';
import { AboutSnippet, VenturesShowcase } from '@/sections/Ventures';
import { BlogPreview, FeaturedCourses, FeaturedProducts, FounderSpotlight, Newsletter, TestimonialsMarquee } from '@/sections/HomeSections';
import { GoldRibbon } from '@/components/GoldEffects';

export default function Home() {
  return (
    <>
      <Hero />
      <GoldRibbon />
      <AboutSnippet />
      <VenturesShowcase />
      <FeaturedProducts />
      <FeaturedCourses />
      <FounderSpotlight />
      <TestimonialsMarquee />
      <GoldRibbon reverse />
      <BlogPreview />
      <Newsletter />
    </>
  );
}
