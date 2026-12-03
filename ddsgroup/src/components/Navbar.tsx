import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { useStore, type Route } from '@/store/StoreContext';
import ThemeToggle from './ThemeToggle';
import { assetUrl } from '@/lib/utils';

const navLinks: { label: string; route: Route }[] = [
  { label: 'Home', route: { name: 'home' } },
  { label: 'Ventures', route: { name: 'ventures' } },
  { label: 'Products', route: { name: 'products' } },
  { label: 'Gallery', route: { name: 'gallery' } },
  { label: 'Blog', route: { name: 'blog' } },
  { label: 'About', route: { name: 'about' } },
  { label: 'Contact', route: { name: 'contact' } },
];

export default function Navbar() {
  const { navigate, route, cartCount, setCartOpen, wishlist, lastAdded } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const active = (l: { route: Route }) =>
    (l.route.name === 'home' && route.name === 'home') ||
    (l.route.name === 'ventures' && (route.name === 'ventures' || route.name === 'venture')) ||
    (l.route.name === 'products' && ['products', 'shop', 'product', 'courses', 'course', 'cart', 'checkout'].includes(route.name)) ||
    (l.route.name === 'blog' && (route.name === 'blog' || route.name === 'post')) ||
    (l.route.name === 'contact' && ['contact', 'mentorship'].includes(route.name)) ||
    (l.route.name !== 'home' && l.route.name === route.name);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'border-b border-white/10 bg-[#00182e]/80 py-3 shadow-lg backdrop-blur-xl' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <button onClick={() => navigate({ name: 'home' })} className="flex items-center gap-3 text-left outline-none">
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[#F5A623]/60 bg-white p-0.5 shadow-md transition-transform duration-500 hover:scale-105">
            <img src={assetUrl('/images/logos/main_group_logo.jpg')} alt="D.D. DHONGADEpatil Group" className="h-full w-full rounded-full object-contain" />
          </div>
          <div className="leading-tight">
            <p className="font-display text-sm font-bold tracking-wide text-white sm:text-base">D.D. DHONGADE<span className="text-[#F5A623]">patil</span></p>
            <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-white/50">Group of Companies</p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <button
              key={l.label}
              onClick={() => navigate(l.route)}
              className={`group relative px-3 py-2 font-accent text-[13px] font-medium uppercase tracking-wider transition-colors ${
                active(l) ? 'text-[#F5A623]' : 'text-white/75 hover:text-white'
              }`}
            >
              {l.label}
              <span
                className={`absolute inset-x-3 -bottom-0.5 h-px bg-[#F5A623] transition-transform duration-300 ${
                  active(l) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            onClick={() => navigate({ name: 'products', tab: 'shop' })}
            className="relative hidden rounded-full p-2.5 text-white/80 transition-colors hover:text-[#F5A623] sm:block"
            aria-label="Wishlist"
          >
            <Heart size={20} className={wishlist.length ? 'fill-[#F5A623] text-[#F5A623]' : ''} />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#F5A623] text-[9px] font-bold text-[#0b2d50]">
                {wishlist.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setCartOpen(true)}
            className="relative rounded-full p-2.5 text-white/80 transition-colors hover:text-[#F5A623]"
            aria-label="Cart"
          >
            <ShoppingBag size={20} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={lastAdded}
                  initial={{ scale: 0.4 }}
                  animate={{ scale: [0.4, 1.5, 1] }}
                  exit={{ scale: 0 }}
                  transition={{ duration: 0.45 }}
                  className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F5A623] px-1 text-[9px] font-bold text-[#0b2d50]"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button
            onClick={() => navigate({ name: 'products', tab: 'courses' })}
            className="ml-1 hidden rounded-full border border-[#F5A623]/70 px-5 py-2 font-accent text-xs font-semibold uppercase tracking-wider text-[#F5A623] transition-all duration-300 hover:bg-[#F5A623] hover:text-[#0b2d50] hover:shadow-[0_0_24px_rgba(245,166,35,0.4)] md:block"
          >
            Start Learning
          </button>
          <button onClick={() => setMobileOpen(true)} className="rounded-full p-2.5 text-white lg:hidden" aria-label="Menu">
            <Menu size={22} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0b2d50]/97 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-lg font-bold text-white">Menu</span>
              <button onClick={() => setMobileOpen(false)} className="rounded-full p-2 text-white"><X size={24} /></button>
            </div>
            <nav className="flex flex-col gap-1 px-6 pt-4">
              {navLinks.map((l, i) => (
                <motion.button
                  key={l.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => { navigate(l.route); setMobileOpen(false); }}
                  className="border-b border-white/10 py-4 text-left font-display text-2xl font-semibold text-white/85 transition-colors hover:text-[#F5A623]"
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
