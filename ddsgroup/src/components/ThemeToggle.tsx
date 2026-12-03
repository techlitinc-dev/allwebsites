import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Sparkles } from 'lucide-react';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="h-9 w-16 rounded-full border border-white/20 bg-white/10 opacity-50" />
    );
  }

  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label="Toggle Theme"
      className="group relative flex h-9 w-16 items-center rounded-full border border-[#F5A623]/40 bg-gradient-to-r from-[#0b2d50] via-[#0e3763] to-[#F5A623]/20 p-1 shadow-inner backdrop-blur-md transition-all duration-500 hover:border-[#F5A623] hover:shadow-[0_0_18px_rgba(245,166,35,0.4)] dark:from-[#00182e] dark:to-[#0e3763]"
    >
      {/* Background ambient glow inside toggle */}
      <span className="absolute inset-0 rounded-full bg-[#F5A623]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Sliding thumb ball */}
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full shadow-md ${
          isDark
            ? 'ml-auto bg-gradient-to-tr from-[#0b2d50] to-[#0e3763] text-[#F5A623] border border-[#F5A623]/50'
            : 'mr-auto bg-gradient-to-tr from-[#FFF4D6] to-[#F5A623] text-[#0b2d50] border border-[#F5A623]'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={isDark ? 'dark' : 'light'}
            initial={{ rotate: -90, scale: 0.2, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.2, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-center"
          >
            {isDark ? (
              <Moon size={14} className="fill-[#F5A623]/20 text-[#F5A623]" />
            ) : (
              <Sun size={14} className="fill-[#0b2d50]/20 text-[#0b2d50]" />
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Passive icons behind thumb */}
      <div className="absolute inset-0 flex items-center justify-between px-2 text-white/40">
        <Sun size={13} className={`transition-opacity duration-300 ${!isDark ? 'opacity-0' : 'opacity-60 text-[#F5A623]'}`} />
        <Moon size={13} className={`transition-opacity duration-300 ${isDark ? 'opacity-0' : 'opacity-60 text-slate-700'}`} />
      </div>

      {/* Subtle floating sparkle on hover */}
      <Sparkles
        size={10}
        className="absolute -right-1 -top-1 text-[#F5A623] opacity-0 transition-all duration-300 group-hover:scale-125 group-hover:opacity-100"
      />
    </button>
  );
}
