import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ventureCategories, ventures } from '@/data/ventures';
import VentureCard from '@/components/VentureCard';
import { CountUp, Reveal, SectionHeading } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';

/** SECTION 2 — About snippet with animated counters. */
export function AboutSnippet() {
  const { navigate } = useStore();
  const stats = [
    { value: 8, suffix: '+', label: 'Years of Trust' },
    { value: 13, suffix: '+', label: 'Ventures' },
    { value: 10000, suffix: '+', label: 'Customers & Students' },
    { value: 25, suffix: '+', label: 'Cities Reached' },
  ];
  return (
    <section className="relative bg-[#0b2d50] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F5A623]">Who We Are</p>
            <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              One family of companies, built on <span className="text-shimmer">trust</span>.
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/60">
              From a single trading desk in Nashik to thirteen ventures spanning finance, education,
              real estate, technology, media, food and agriculture — the D.D. DHONGADEpatil Group exists
              to turn ambition into prosperity for every family we touch.
            </p>
            <button
              onClick={() => navigate({ name: 'about' })}
              className="group mt-6 inline-flex items-center gap-2 font-accent text-sm font-semibold uppercase tracking-wider text-[#F5A623]"
            >
              Read More
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </Reveal>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-sm transition-colors duration-500 hover:border-[#F5A623]/50">
                  <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 font-accent text-[11px] uppercase tracking-[0.2em] text-white/50">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** SECTION 3 — The 13-venture animated showcase with filter tabs and staggered entrance. */
export function VenturesShowcase() {
  const [filter, setFilter] = useState<(typeof ventureCategories)[number]>('All');
  const filtered = filter === 'All' ? ventures : ventures.filter((v) => v.category === filter);

  return (
    <section id="ventures-grid" className="relative bg-[#00182e] py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F5A623]/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Ecosystem" title="Thirteen Ventures. One Vision." />

        <Reveal className="mb-12 flex flex-wrap justify-center gap-2.5">
          {ventureCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-5 py-2 font-accent text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                filter === c
                  ? 'border-[#F5A623] bg-[#F5A623] text-[#0b2d50] shadow-[0_0_20px_rgba(245,166,35,0.4)]'
                  : 'border-white/15 text-white/60 hover:border-[#F5A623]/60 hover:text-[#F5A623]'
              }`}
            >
              {c}
            </button>
          ))}
        </Reveal>

        <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1200 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((v, i) => (
              <VentureCard key={v.slug} venture={v} index={i} layout />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
