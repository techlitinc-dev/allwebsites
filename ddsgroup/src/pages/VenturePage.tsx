import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { getVenture, ventures } from '@/data/ventures';
import { testimonials } from '@/data/content';
import VentureLogo from '@/components/VentureLogo';
import { CountUp, Reveal, SectionHeading } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';

/** /ventures/:slug — template-driven page for each of the 13 ventures. */
export default function VenturePage({ slug }: { slug: string }) {
  const { navigate } = useStore();
  const v = getVenture(slug);
  if (!v) return null;

  const vTestimonials = testimonials.filter((t) => t.venture === v.testimonialVenture);
  const related = ventures.filter((x) => x.slug !== v.slug && x.category === v.category).slice(0, 3);
  const relatedFinal = related.length ? related : ventures.filter((x) => x.slug !== v.slug).slice(0, 3);

  return (
    <div className="bg-[#0b2d50]">
      {/* Venture hero */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden pt-24" style={{ background: `linear-gradient(135deg, #00182e 0%, #0b2d50 45%, ${v.accentSoft.replace(/[\d.]+\)$/, '0.25)')} 100%)` }}>
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr]">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotate: -12 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <VentureLogo monogram={v.monogram} logo={v.logo} accent={v.accent} size={180} alt={v.name} />
            </motion.div>
            <div>
              <motion.p
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                className="mb-3 font-accent text-xs font-semibold uppercase tracking-[0.35em]"
                style={{ color: v.accent }}
              >
                {v.category} Venture
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}
                className="font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl"
              >
                {v.name}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7 }}
                className="mt-4 max-w-xl text-lg text-white/65"
              >
                {v.tagline}
              </motion.p>
              <motion.button
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                onClick={() => navigate(v.ctaTarget === 'courses' ? { name: 'courses' } : v.ctaTarget === 'shop' ? { name: 'shop' } : { name: 'contact' })}
                className="mt-8 rounded-full px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all duration-300 hover:scale-105"
                style={{ background: v.accent, boxShadow: `0 0 28px ${v.accentSoft.replace(/[\d.]+\)$/, '0.5)')}` }}
              >
                {v.cta}
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* About + stats */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em]" style={{ color: v.accent }}>About the Venture</p>
            <h2 className="font-display text-3xl font-bold text-white">Why {v.shortName} Exists</h2>
            <p className="mt-5 leading-relaxed text-white/60">{v.longDescription}</p>
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border-l-2 bg-white/[0.04] p-5" style={{ borderColor: v.accent }}>
                <p className="font-accent text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: v.accent }}>Vision</p>
                <p className="mt-1.5 text-sm text-white/70">{v.vision}</p>
              </div>
              <div className="rounded-2xl border-l-2 bg-white/[0.04] p-5" style={{ borderColor: v.accent }}>
                <p className="font-accent text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: v.accent }}>Mission</p>
                <p className="mt-1.5 text-sm text-white/70">{v.mission}</p>
              </div>
            </div>
          </Reveal>
          <div className="grid content-center gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {v.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-7 py-6">
                  <p className="font-accent text-xs uppercase tracking-[0.2em] text-white/50">{s.label}</p>
                  <p className="font-display text-4xl font-extrabold text-white">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offerings */}
      <section className="bg-[#00182e] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="What We Offer" title={`${v.shortName} — Products & Services`} />
          <div className="grid gap-6 sm:grid-cols-2">
            {v.offerings.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.08}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-500 hover:-translate-y-1.5" style={{ ['--vaccent' as string]: v.accent }}>
                  <div className="mb-4 h-1 w-10 rounded-full transition-all duration-500 group-hover:w-20" style={{ background: v.accent }} />
                  <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[var(--vaccent)]">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{o.desc}</p>
                  {o.price && (
                    <p className="mt-4 font-accent text-sm font-bold" style={{ color: v.accent }}>{o.price}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {vTestimonials.length > 0 && (
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading eyebrow="Testimonials" title="What People Say" />
            <div className="grid gap-6 md:grid-cols-2">
              {vTestimonials.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.1}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                    <div className="mb-3 flex gap-1">
                      {Array.from({ length: t.rating }).map((_, s) => <Star key={s} size={14} className="fill-[#F5A623] text-[#F5A623]" />)}
                    </div>
                    <p className="leading-relaxed text-white/70">"{t.text}"</p>
                    <p className="mt-4 text-sm font-semibold text-white">{t.name} <span className="font-normal text-white/40">— {t.location}</span></p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact / Inquiry */}
      <section className="bg-[#00182e] py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading eyebrow="Get in Touch" title={`Enquire About ${v.shortName}`} />
          <Reveal>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <input placeholder="Full Name" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623] focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]" />
                <input placeholder="Phone Number" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623] focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]" />
              </div>
              <input placeholder="Email Address" type="email" className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623] focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]" />
              <textarea placeholder={`Tell us what you need from ${v.shortName}...`} rows={4} className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623] focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]" />
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" className="flex-1 rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]">
                  Send Enquiry
                </button>
                <a
                  href="https://wa.me/919822000000" target="_blank" rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#10B981]/60 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#10B981] transition-all hover:bg-[#10B981] hover:text-[#0b2d50]"
                >
                  <MessageCircle size={16} /> WhatsApp Us
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* Related ventures */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Keep Exploring" title="Related Ventures" />
          <div className="grid gap-6 sm:grid-cols-3">
            {relatedFinal.map((r) => (
              <Reveal key={r.slug}>
                <button
                  onClick={() => navigate({ name: 'venture', slug: r.slug })}
                  className="group flex w-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-[#F5A623]/40"
                >
                  <VentureLogo monogram={r.monogram} logo={r.logo} accent={r.accent} size={64} alt={r.name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display font-bold text-white transition-colors group-hover:text-[#F5A623]">{r.name}</p>
                    <p className="truncate text-xs text-white/45">{r.tagline}</p>
                  </div>
                  <ArrowRight size={16} className="shrink-0 text-white/30 transition-all group-hover:translate-x-1 group-hover:text-[#F5A623]" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
