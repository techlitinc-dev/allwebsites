import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/** Scroll-triggered reveal wrapper (fade-up, optional delay). */
export function Reveal({ children, delay = 0, className = '', y = 32 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Animated counter that counts up when scrolled into view. */
export function CountUp({ value, suffix = '', duration = 1.8 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState('0');
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const isFloat = !Number.isInteger(value);
          const tick = (now: number) => {
            const p = Math.min((now - start) / (duration * 1000), 1);
            const eased = 1 - Math.pow(1 - p, 3);
            const v = value * eased;
            setDisplay(isFloat ? v.toFixed(1) : Math.round(v).toLocaleString('en-IN'));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, duration]);

  return (
    <span ref={ref}>
      {display}
      <span className="text-[#F5A623]">{suffix}</span>
    </span>
  );
}

/** Section heading with eyebrow + display title + gold ornaments. */
export function SectionHeading({ eyebrow, title, center = true, light = true }: { eyebrow: string; title: string; center?: boolean; light?: boolean }) {
  return (
    <Reveal className={`relative mb-12 ${center ? 'text-center' : ''}`}>
      {/* soft gold halo behind the heading */}
      <div className={`pointer-events-none absolute -top-10 h-32 w-96 rounded-full bg-[#F5A623]/10 blur-[70px] ${center ? 'left-1/2 -translate-x-1/2' : '-left-8'}`} />
      <p className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F5A623] ${center ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#F5A623]" />
        {eyebrow}
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#F5A623]" />
      </p>
      <h2 className={`relative font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-[#0b2d50]'}`}>{title}</h2>
      <div className={`mt-5 flex items-center gap-2 ${center ? 'justify-center' : ''}`}>
        <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#F5A623]" />
        <span className="text-[10px] text-[#F5A623]">✦</span>
        <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#F5A623]" />
      </div>
    </Reveal>
  );
}
