import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ventureCategories, ventures } from '@/data/ventures';
import VentureCard from '@/components/VentureCard';
import { Reveal, SectionHeading } from '@/components/ui-primitives';

/** /ventures — full hub grid of all 13 ventures. */
export default function VenturesHub() {
  const [filter, setFilter] = useState<(typeof ventureCategories)[number]>('All');
  const filtered = filter === 'All' ? ventures : ventures.filter((v) => v.category === filter);

  return (
    <div className="relative min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0b2d50]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="The Ecosystem" title="All 13 Ventures" />
        <Reveal className="mb-12 flex flex-wrap justify-center gap-2.5">
          {ventureCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-5 py-2 font-accent text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                filter === c ? 'border-[#F5A623] bg-[#F5A623] text-[#0b2d50]' : 'border-white/15 text-white/60 hover:border-[#F5A623]/60 hover:text-[#F5A623]'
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
    </div>
  );
}
