import { Quote } from 'lucide-react';
import { testimonials } from '@/data/content';
import { Reveal, SectionHeading } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';

/** /testimonials — full success stories page. */
export function Testimonials() {
  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Success Stories" title="Words That Keep Us Going" />
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} className="break-inside-avoid">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors hover:border-[#F5A623]/40">
                <Quote size={20} className="mb-3 text-[#F5A623]/60" />
                <p className="leading-relaxed text-white/70">{t.text}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/45">{t.location} · {t.venture} · {t.language}</p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }).map((_, s) => <span key={s} className="text-xs text-[#F5A623]">★</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export { default as Gallery } from './GalleryPage';

/** /careers — join us page. */
export function Careers() {
  const { navigate } = useStore();
  const roles = [
    { title: 'Trading Content Writer', team: 'ProfitPlus', type: 'Full-time · Nashik' },
    { title: 'Video Editor & Colourist', team: 'D3Motion Pictures', type: 'Full-time · Nashik' },
    { title: 'Frontend Developer (React)', team: 'TechLIT AI', type: 'Remote · Contract' },
    { title: 'Sales Manager — Realty', team: 'DreamDwell', type: 'Full-time · Nashik' },
    { title: 'Farm Partnerships Lead', team: 'Agro Solutions', type: 'Field · North Maharashtra' },
    { title: 'Customer Support (Marathi/Hindi)', team: 'Group HQ', type: 'Full-time · Nashik' },
  ];
  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Join the Family" title="Careers at the DD Group" />
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-white/60">
            Thirteen ventures means thirteen ways to grow. We hire for attitude and train for skill —
            and we promote from within, always.
          </p>
        </Reveal>
        <div className="mx-auto max-w-3xl space-y-4">
          {roles.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.06}>
              <button
                onClick={() => navigate({ name: 'contact' })}
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#F5A623]/50"
              >
                <div>
                  <p className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#F5A623]">{r.title}</p>
                  <p className="mt-1 text-xs text-white/45">{r.team} · {r.type}</p>
                </div>
                <span className="rounded-full border border-[#F5A623]/50 px-5 py-2 font-accent text-xs font-bold uppercase tracking-wider text-[#F5A623] transition-all group-hover:bg-[#F5A623] group-hover:text-[#0b2d50]">
                  Apply
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
