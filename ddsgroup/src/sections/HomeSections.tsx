import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { products } from '@/data/products';
import { courses } from '@/data/courses';
import { posts, testimonials } from '@/data/content';
import ProductCard from '@/components/ProductCard';
import CourseCard from '@/components/CourseCard';
import VentureLogo from '@/components/VentureLogo';
import { Reveal, SectionHeading } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';
import { assetUrl } from '@/lib/utils';

/** SECTION 4 — Featured products, horizontal drag carousel. */
export function FeaturedProducts() {
  const { navigate } = useStore();
  const scroller = useRef<HTMLDivElement>(null);
  const featured = products.filter((p) => p.featured);
  const scrollBy = (dir: number) => scroller.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });

  return (
    <section className="bg-[#0b2d50] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow="The Store" title="Featured Products" center={false} />
          <div className="mb-12 hidden gap-2 sm:flex">
            <button onClick={() => scrollBy(-1)} className="rounded-full border border-white/15 p-3 text-white/70 transition-all hover:border-[#F5A623] hover:text-[#F5A623]"><ArrowLeft size={18} /></button>
            <button onClick={() => scrollBy(1)} className="rounded-full border border-white/15 p-3 text-white/70 transition-all hover:border-[#F5A623] hover:text-[#F5A623]"><ArrowRight size={18} /></button>
          </div>
        </div>
        <div ref={scroller} className="-mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {featured.map((p, i) => (
            <div key={p.id} className="w-[300px] shrink-0 snap-start">
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
        <Reveal className="mt-8 text-center">
          <button
            onClick={() => navigate({ name: 'products' })}
            className="group inline-flex items-center gap-2 rounded-full border border-[#F5A623]/60 px-7 py-3 font-accent text-sm font-bold uppercase tracking-wider text-[#F5A623] transition-all duration-300 hover:bg-[#F5A623] hover:text-[#0b2d50] hover:shadow-[0_0_24px_rgba(245,166,35,0.4)]"
          >
            View All Products <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/** SECTION 5 — Featured courses on a subtle grid pattern. */
export function FeaturedCourses() {
  const { navigate } = useStore();
  const featured = courses.filter((c) => c.featured);
  return (
    <section className="relative bg-[#00182e] py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{ backgroundImage: 'linear-gradient(rgba(245,166,35,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.05) 1px, transparent 1px)', backgroundSize: '44px 44px' }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="ProfitPlus Academy" title="Learn the Markets, Master Your Money" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, i) => <CourseCard key={c.slug} course={c} index={i} />)}
        </div>
        <Reveal className="mt-10 text-center">
          <button
            onClick={() => navigate({ name: 'products', tab: 'courses' })}
            className="group inline-flex items-center gap-2 rounded-full border border-[#F5A623]/60 px-7 py-3 font-accent text-sm font-bold uppercase tracking-wider text-[#F5A623] transition-all duration-300 hover:bg-[#F5A623] hover:text-[#0b2d50] hover:shadow-[0_0_24px_rgba(245,166,35,0.4)]"
          >
            Browse All Courses <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/** SECTION 6 — Founder spotlight with animated quote reveal. */
export function FounderSpotlight() {
  const { navigate } = useStore();
  const words = '"Dream Big, Become Successful, and Empower Others to Succeed."'.split(' ');
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0b2d50] to-[#00182e] py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#F5A623]/12 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <div
            onClick={() => navigate({ name: 'founder' })}
            className="group/card relative mx-auto w-fit cursor-pointer transition-transform duration-500 hover:scale-105"
          >
            <div className="absolute -inset-4 rounded-[2rem] border border-[#F5A623]/30 transition-colors duration-500 group-hover/card:border-[#F5A623]" />
            <div className="relative flex h-[390px] w-[300px] flex-col items-center justify-center gap-4 rounded-[1.6rem] bg-gradient-to-br from-[#0e3763] to-[#0b2d50] p-8 text-center shadow-[0_0_50px_rgba(245,166,35,0.15)]">
              <VentureLogo logo={assetUrl('/images/logos/main_group_logo.jpg')} monogram="DD" accent="#F5A623" size={120} alt="D.D. DHONGADEpatil Group" />
              <p className="font-display text-2xl font-bold text-white transition-colors group-hover/card:text-[#F5A623]">Dr. D.D. DHONGADE<span className="text-[#F5A623]">patil</span></p>
              <p className="font-accent text-[10px] uppercase tracking-[0.3em] text-[#F5A623]">Founder · Master Trader · Author</p>
              <span className="mt-1 rounded-full bg-[#F5A623]/15 px-4 py-1.5 font-accent text-[10px] font-bold uppercase tracking-wider text-[#F5A623] group-hover/card:bg-[#F5A623] group-hover/card:text-[#0b2d50]">
                View Founder Profile →
              </span>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F5A623]">Founder Spotlight</p>
          </Reveal>
          <h2 className="font-display text-3xl font-bold leading-snug text-white sm:text-4xl">
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: '110%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h2>
          <Reveal delay={0.4}>
            <p className="mt-6 max-w-lg leading-relaxed text-white/60">
              A trader, teacher and entrepreneur from Nashik, Dr. D.D. DHONGADEpatil has spent nearly a decade
              turning financial literacy into a movement — 10,000+ students, 13 ventures and one unshakeable belief:
              prosperity is a skill anyone can learn.
            </p>
            <button
              onClick={() => navigate({ name: 'founder' })}
              className="group mt-7 inline-flex items-center gap-2 font-accent text-sm font-semibold uppercase tracking-wider text-[#F5A623]"
            >
              Meet the Founder <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** SECTION 7 — Testimonials marquee (pause on hover). */
export function TestimonialsMarquee() {
  const doubled = [...testimonials, ...testimonials];
  return (
    <section className="relative overflow-hidden bg-[#00182e] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Voices of Trust" title="10,000+ Stories of Change" />
      </div>
      <div className="marquee-paused relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#00182e] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#00182e] to-transparent" />
        <div className="animate-marquee flex w-max gap-6 px-6">
          {doubled.map((t, i) => (
            <div key={i} className="w-[340px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
              <Quote size={20} className="mb-3 text-[#F5A623]/60" />
              <p className="mb-5 line-clamp-4 text-sm leading-relaxed text-white/70">{t.text}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5A623]/40 bg-[#F5A623]/10 font-display text-sm font-bold text-[#fce1b6]">
                    {t.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/45">{t.location} · {t.venture}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <span key={s} className="text-xs text-[#F5A623]">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** SECTION 8 — Latest blog posts. */
export function BlogPreview() {
  const { navigate } = useStore();
  const latest = posts.filter((p) => p.featured);
  return (
    <section className="bg-[#0b2d50] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="From the Desk" title="Latest Articles & Insights" />
        <div className="grid gap-6 md:grid-cols-3">
          {latest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <button
                onClick={() => navigate({ name: 'post', slug: p.slug })}
                className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-left backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623]/50"
              >
                <div className="relative flex h-44 items-center justify-center" style={{ background: p.hue }}>
                  <span className="text-5xl transition-transform duration-500 group-hover:scale-110">{p.emoji}</span>
                  <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#fce1b6] backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="p-5">
                  <p className="mb-2 text-xs text-white/40">{p.date} · {p.readTime} min read</p>
                  <h3 className="mb-2 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#F5A623]">{p.title}</h3>
                  <p className="line-clamp-2 text-sm text-white/55">{p.excerpt}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <button
            onClick={() => navigate({ name: 'blog' })}
            className="group inline-flex items-center gap-2 rounded-full border border-[#F5A623]/60 px-7 py-3 font-accent text-sm font-bold uppercase tracking-wider text-[#F5A623] transition-all duration-300 hover:bg-[#F5A623] hover:text-[#0b2d50] hover:shadow-[0_0_24px_rgba(245,166,35,0.4)]"
          >
            Read All Articles <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/** SECTION 9 — Newsletter capture with golden focus ring + particle burst on submit. */
export function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
    setTimeout(() => { setDone(false); setEmail(''); }, 3200);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#00182e] via-[#0b2d50] to-[#00182e] py-24">
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F5A623]">Stay in the Circle</p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Join <span className="text-shimmer">10,000+</span> Members
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/55">
            Weekly market insights, new course drops, CarePlus offers and stories from across the Group — straight to your inbox.
          </p>
          <form onSubmit={submit} className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm text-white placeholder-white/35 outline-none backdrop-blur transition-all duration-300 focus:border-[#F5A623] focus:shadow-[0_0_0_4px_rgba(245,166,35,0.15),0_0_24px_rgba(245,166,35,0.25)]"
            />
            <button
              type="submit"
              className="btn-lux rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_rgba(245,166,35,0.5)]"
            >
              {done ? 'Welcome! 🎉' : 'Subscribe'}
            </button>
          </form>
          <p className="mt-4 text-xs text-white/35">No spam. Unsubscribe anytime.</p>
        </Reveal>
      </div>
    </section>
  );
}
