import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from 'next-themes';
import Lenis from 'lenis';
import { StoreProvider, useStore } from '@/store/StoreContext';
import GoldenParticles from '@/components/GoldenParticles';
import CustomCursor from '@/components/CustomCursor';
import { ParallaxOrbs, ScrollProgress } from '@/components/GoldEffects';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import Loader from '@/components/Loader';
import { Toaster } from '@/components/ui/sonner';
import Home from '@/pages/Home';
import VenturesHub from '@/pages/VenturesHub';
import VenturePage from '@/pages/VenturePage';
import Products from '@/pages/Products';
import Shop from '@/pages/Shop';
import ProductPage from '@/pages/ProductPage';
import Courses from '@/pages/Courses';
import CoursePage from '@/pages/CoursePage';
import Mentorship from '@/pages/Mentorship';
import { Blog, BlogPost } from '@/pages/Blog';
import { About, Contact, Founder } from '@/pages/Static';
import { CartPage, Checkout, OrderConfirmation } from '@/pages/Commerce';
import { Careers, Gallery, Testimonials } from '@/pages/Misc';
import { PrivacyPolicy, TermsOfUse } from '@/pages/Legal';

function RouteView() {
  const { route } = useStore();
  switch (route.name) {
    case 'home': return <Home />;
    case 'about': return <About />;
    case 'founder': return <Founder />;
    case 'ventures': return <VenturesHub />;
    case 'venture': return <VenturePage slug={route.slug} />;
    case 'products': return <Products initialTab={'tab' in route ? route.tab : undefined} />;
    case 'shop': return <Shop initialCategory={route.category} />;
    case 'product': return <ProductPage slug={route.slug} />;
    case 'cart': return <CartPage />;
    case 'checkout': return <Checkout />;
    case 'order-confirmation': return <OrderConfirmation orderId={route.orderId} />;
    case 'courses': return <Courses />;
    case 'course': return <CoursePage slug={route.slug} />;
    case 'mentorship': return <Mentorship />;
    case 'blog': return <Blog />;
    case 'post': return <BlogPost slug={route.slug} />;
    case 'testimonials': return <Testimonials />;
    case 'gallery': return <Gallery />;
    case 'contact': return <Contact initialTab={'tab' in route ? route.tab : undefined} />;
    case 'careers': return <Careers />;
    case 'privacy': return <PrivacyPolicy />;
    case 'terms': return <TermsOfUse />;
  }
}

function Shell() {
  const { route } = useStore();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let raf = 0;
    const loop = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  const key = route.name + ('slug' in route ? route.slug : '');

  return (
    <div className="relative min-h-screen bg-[#0b2d50]">
      <GoldenParticles />
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <ScrollProgress />
      <ParallaxOrbs />
      <CustomCursor />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={key}
          initial={{ opacity: 0, scale: 0.985, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.01, y: -10 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="relative z-10"
        >
          <RouteView />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
      <Toaster position="bottom-right" richColors theme="dark" />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </ThemeProvider>
  );
}
