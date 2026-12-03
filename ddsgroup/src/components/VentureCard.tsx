import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Venture } from '@/data/ventures';
import VentureLogo from '@/components/VentureLogo';
import { useStore } from '@/store/StoreContext';

interface Props {
  venture: Venture;
  index?: number;
  layout?: boolean;
}

/**
 * Venture card with 3D perspective tilt, pointer-tracking gold spotlight,
 * parallax logo lift and accent glow border. Used on Home + Ventures hub.
 */
export default function VentureCard({ venture: v, index = 0, layout = false }: Props) {
  const { navigate } = useStore();
  const ref = useRef<HTMLButtonElement>(null);
  const [hover, setHover] = useState(false);
  const [spot, setSpot] = useState({ x: '50%', y: '50%' });

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-8, 8]), { stiffness: 180, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    px.set(x);
    py.set(y);
    setSpot({ x: `${e.clientX - r.left}px`, y: `${e.clientY - r.top}px` });
  };
  const onLeave = () => {
    setHover(false);
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.button
      ref={ref}
      layout={layout}
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={onLeave}
      onClick={() => navigate({ name: 'venture', slug: v.slug })}
      style={{ rotateX, rotateY, transformPerspective: 900, ['--vaccent' as string]: v.accent }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-left backdrop-blur-sm transition-colors duration-500 [transform-style:preserve-3d] hover:border-[var(--vaccent)] hover:bg-white/[0.06]"
    >
      {/* pointer-tracking gold spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: hover ? 1 : 0,
          background: `radial-gradient(340px circle at ${spot.x} ${spot.y}, ${v.accent}26, rgba(245,166,35,0.08) 45%, transparent 70%)`,
        }}
      />
      {/* corner bloom */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-30"
        style={{ background: v.accent }}
      />
      {/* gold top hairline that sweeps in on hover */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[var(--vaccent)] via-[#fce1b6] to-[var(--vaccent)] transition-transform duration-700 group-hover:scale-x-100" />

      <div className="relative flex items-start justify-between [transform:translateZ(34px)]">
        <div className="transition-transform duration-500 group-hover:scale-110">
          <VentureLogo monogram={v.monogram} logo={v.logo} accent={v.accent} size={92} alt={v.name} />
        </div>
        <span
          className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
          style={{ background: v.accentSoft, color: v.accent }}
        >
          {v.category}
        </span>
      </div>
      <h3 className="relative mt-6 font-display text-xl font-bold text-white transition-colors duration-300 [transform:translateZ(24px)] group-hover:text-[var(--vaccent)]">
        {v.name}
      </h3>
      <p className="relative mt-2 text-sm leading-relaxed text-white/55 [transform:translateZ(16px)]">{v.description}</p>
      <div className="relative mt-5 flex items-center gap-2 font-accent text-xs font-semibold uppercase tracking-wider text-white/40 transition-colors duration-300 [transform:translateZ(20px)] group-hover:text-[var(--vaccent)]">
        Explore
        <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1.5" />
      </div>
    </motion.button>
  );
}
