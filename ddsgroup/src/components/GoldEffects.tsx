import { motion, useScroll, useTransform } from 'framer-motion';
import { ventures } from '@/data/ventures';

/** Gold progress bar pinned to the top of the viewport while scrolling. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left bg-gradient-to-r from-[#af915f] via-[#F5A623] to-[#fce1b6] shadow-[0_0_12px_rgba(245,166,35,0.6)]"
    />
  );
}

/**
 * Fixed ambient gold orbs drifting at different scroll speeds (parallax depth).
 * Blended softly over every section for a warm golden atmosphere.
 */
export function ParallaxOrbs() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 5000], [0, -520]);
  const y2 = useTransform(scrollY, [0, 5000], [0, 340]);
  const y3 = useTransform(scrollY, [0, 5000], [0, -760]);
  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden mix-blend-screen" aria-hidden>
      <motion.div style={{ y: y1 }} className="absolute -left-36 top-[12%] h-96 w-96 rounded-full bg-[#F5A623]/[0.08] blur-[110px]" />
      <motion.div style={{ y: y2 }} className="absolute right-[-12%] top-[42%] h-[30rem] w-[30rem] rounded-full bg-[#af915f]/[0.09] blur-[140px]" />
      <motion.div style={{ y: y3 }} className="absolute left-[28%] top-[72%] h-80 w-80 rounded-full bg-[#F5A623]/[0.07] blur-[120px]" />
    </div>
  );
}

/** Rotated, infinitely scrolling gold ribbon listing all 13 ventures. */
export function GoldRibbon({ reverse = false }: { reverse?: boolean }) {
  const names = ventures.map((v) => v.shortName);
  const row = [...names, ...names];
  return (
    <div className="relative overflow-hidden bg-[#00182e] py-7">
      <div
        className={`-mx-8 -rotate-[1.2deg] overflow-hidden bg-gradient-to-r from-[#8a6b35] via-[#F5A623] to-[#8a6b35] py-4 shadow-[0_0_50px_rgba(245,166,35,0.35)] ${reverse ? 'rotate-[1.2deg]' : ''}`}
      >
        <div
          className="animate-marquee flex w-max items-center"
          style={{ animationDuration: '30s', animationDirection: reverse ? 'reverse' : 'normal' }}
        >
          {row.map((n, i) => (
            <span
              key={i}
              className="flex items-center whitespace-nowrap px-6 font-accent text-sm font-bold uppercase tracking-[0.3em] text-[#0b2d50]"
            >
              {n}
              <span className="ml-12 text-[#0b2d50]/50">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
