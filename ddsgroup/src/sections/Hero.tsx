import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import RotatingBadge from '@/components/RotatingBadge';
import { useStore } from '@/store/StoreContext';
import { assetUrl } from '@/lib/utils';

const taglines = [
  "Health + Wealth + Happiness = DD's ProfitPlus",
  'स्वास्थ्य + संपत्ती + आनंद = DD\'s ProfitPlus',
  'आरोग्य + संपत्ती + आनंद = DD\'s ProfitPlus',
];

/** Floating venture monogram chip with its own parallax speed + float loop. */
function FloatChip({ monogram, accent, x, y, size, factor, delay }: {
  monogram: string; accent: string; x: string; y: string; size: number; factor: number; delay: number;
}) {
  const { scrollY } = useScroll();
  const py = useTransform(scrollY, [0, 700], [0, factor]);
  return (
    <motion.div
      style={{ left: x, top: y, y: py }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute hidden lg:block"
    >
      <div
        className="animate-float-slow flex items-center justify-center rounded-full border backdrop-blur-sm"
        style={{
          width: size, height: size,
          borderColor: `${accent}88`,
          background: `${accent}14`,
          boxShadow: `0 0 ${size / 2}px ${accent}33`,
          animationDelay: `${delay}s`,
          animationDuration: `${5 + delay}s`,
        }}
      >
        <span className="font-display font-bold" style={{ color: accent, fontSize: size * 0.28 }}>{monogram}</span>
      </div>
    </motion.div>
  );
}

function useTypewriter(lines: string[], speed = 42, pause = 1800) {
  const [text, setText] = useState('');
  const [line, setLine] = useState(0);
  useEffect(() => {
    const current = lines[line % lines.length];
    let i = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const step = () => {
      if (!deleting) {
        i++;
        setText(current.slice(0, i));
        if (i === current.length) { deleting = true; timer = setTimeout(step, pause); return; }
        timer = setTimeout(step, speed);
      } else {
        i -= 3;
        setText(current.slice(0, Math.max(i, 0)));
        if (i <= 0) { setLine((l) => l + 1); return; }
        timer = setTimeout(step, 18);
      }
    };
    timer = setTimeout(step, 300);
    return () => clearTimeout(timer);
  }, [line, lines, speed, pause]);
  return text;
}

/** SECTION 1 — Full-viewport hero: particles, typing subtitle, founder portrait, rotating seal. */
export default function Hero() {
  const { navigate } = useStore();
  const typed = useTypewriter(taglines);
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 600], [0, 160]);
  const fade = useTransform(scrollY, [0, 480], [1, 0]);

  const scrollToVentures = () => document.getElementById('ventures-grid')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#00182e] via-[#0b2d50] to-[#0e3763]">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-[#F5A623]/15 blur-[130px]" />
      <div className="pointer-events-none absolute right-1/4 top-0 h-[380px] w-[380px] rounded-full bg-[#af915f]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-[#10B981]/10 blur-[130px]" />
      {/* floating parallax venture monograms */}
      <FloatChip monogram="P+" accent="#F5A623" x="4%" y="20%" size={58} factor={-110} delay={1.2} />
      <FloatChip monogram="EC" accent="#2f62d0" x="92%" y="16%" size={50} factor={-70} delay={1.4} />
      <FloatChip monogram="C+" accent="#10B981" x="7%" y="72%" size={52} factor={80} delay={1.6} />
      <FloatChip monogram="TL" accent="#2f62d0" x="94%" y="66%" size={46} factor={110} delay={1.8} />
      <FloatChip monogram="DW" accent="#B98A3E" x="16%" y="8%" size={42} factor={-50} delay={2.0} />
      <FloatChip monogram="D3" accent="#A78BFA" x="78%" y="84%" size={44} factor={60} delay={2.2} />
      <FloatChip monogram="AG" accent="#84CC16" x="36%" y="88%" size={40} factor={90} delay={2.4} />

      <motion.div style={{ y: yParallax, opacity: fade }} className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/40 bg-[#F5A623]/10 px-4 py-1.5"
            >
              <Sparkles size={13} className="text-[#F5A623]" />
              <span className="font-accent text-[11px] font-semibold uppercase tracking-[0.25em] text-[#fce1b6]">13 Ventures · One Vision · Nashik, India</span>
            </motion.div>

            <h1 className="font-display font-extrabold leading-[1.05] text-white">
              {['D.D. DHONGADE', 'GROUP OF'].map((line, li) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="block text-5xl tracking-wide sm:text-6xl lg:text-7xl"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + li * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {li === 0 ? <>D.D. DHONGADE<span className="text-shimmer">patil</span></> : line}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden">
                <motion.span
                  className="block text-5xl tracking-[0.18em] text-[#F5A623] sm:text-6xl lg:text-7xl"
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                  COMPANIES
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-7 min-h-[3.5rem] max-w-xl font-body text-lg text-[#fce1b6]/90 sm:text-xl"
            >
              {typed}
              <span className="typing-caret ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-[#F5A623]" />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.7 }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <button
                onClick={scrollToVentures}
                className="btn-lux gold-pulse rounded-full bg-gradient-to-r from-[#F5A623] via-[#f8b84a] to-[#d98e12] px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all duration-300 hover:scale-105"
              >
                Explore Our Ventures
              </button>
              <button
                onClick={() => navigate({ name: 'products', tab: 'all' })}
                className="flex items-center gap-2 rounded-full border border-white/25 px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#F5A623] hover:text-[#F5A623] hover:shadow-[0_0_24px_rgba(245,166,35,0.3)]"
              >
                <BookOpen size={15} /> Explore Products
              </button>
              <button
                onClick={() => navigate({ name: 'products', tab: 'courses' })}
                className="flex items-center gap-2 rounded-full border border-[#10B981]/50 px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#10B981] transition-all duration-300 hover:bg-[#10B981] hover:text-[#0b2d50] hover:shadow-[0_0_24px_rgba(16,185,129,0.4)]"
              >
                <GraduationCap size={15} /> Start Learning
              </button>
            </motion.div>
          </div>

          {/* Founder portrait with golden glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto hidden lg:block"
          >
            <div
              onClick={() => navigate({ name: 'founder' })}
              className="animate-float-slow group/heroCard relative cursor-pointer transition-transform duration-500 hover:scale-105"
            >
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-[#F5A623]/50 via-[#F5A623]/10 to-transparent blur-2xl transition-opacity duration-500 group-hover/heroCard:opacity-100" />
              <div className="relative h-[420px] w-[340px] overflow-hidden rounded-[2rem] border border-[#F5A623]/50 bg-gradient-to-br from-[#0e3763] to-[#0b2d50] shadow-[0_0_60px_rgba(245,166,35,0.25)] transition-colors duration-500 group-hover/heroCard:border-[#F5A623]">
                <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
                  <div className="overflow-hidden rounded-full border-2 border-[#F5A623]/70 bg-white p-1 shadow-lg transition-transform duration-500 group-hover/heroCard:scale-110">
                    <img src={assetUrl('/images/logos/main_group_logo.jpg')} alt="Dr. D.D. DHONGADEpatil" className="h-24 w-24 rounded-full object-contain" />
                  </div>
                  <p className="font-display text-xl font-bold text-white transition-colors group-hover/heroCard:text-[#F5A623]">Dr. D.D. DHONGADE<span className="text-[#F5A623]">patil</span></p>
                  <p className="font-accent text-[10px] uppercase tracking-[0.3em] text-[#F5A623]">Founder & Chairman</p>
                  <p className="text-xs italic leading-relaxed text-white/60">"Dream Big, Become Successful, and Empower Others to Succeed"</p>
                  <span className="mt-1 rounded-full bg-[#F5A623]/15 px-4 py-1 font-accent text-[10px] font-bold uppercase tracking-wider text-[#F5A623] group-hover/heroCard:bg-[#F5A623] group-hover/heroCard:text-[#0b2d50]">
                    View Founder Profile →
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8">
                <RotatingBadge size={120} />
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.button
        onClick={scrollToVentures}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/50 transition-colors hover:text-[#F5A623]"
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </motion.button>
    </section>
  );
}
