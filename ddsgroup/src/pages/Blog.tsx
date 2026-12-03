import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { getPost, posts } from '@/data/content';
import { Reveal, SectionHeading } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';

/** /blog — blog hub. */
export function Blog() {
  const { navigate } = useStore();
  return (
    <div className="relative min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[400px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0b2d50]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="The DD Journal" title="Articles, Stories & Insights" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 0.08}>
              <button
                onClick={() => navigate({ name: 'post', slug: p.slug })}
                className="group w-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-left backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623]/50"
              >
                <div className="relative flex h-48 items-center justify-center" style={{ background: p.hue }}>
                  <span className="text-5xl transition-transform duration-500 group-hover:scale-110">{p.emoji}</span>
                  <span className="absolute left-3 top-3 rounded-full bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#fce1b6] backdrop-blur">{p.category}</span>
                </div>
                <div className="p-5">
                  <p className="mb-2 text-xs text-white/40">{p.date} · {p.readTime} min read · {p.author}</p>
                  <h3 className="mb-2 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#F5A623]">{p.title}</h3>
                  <p className="line-clamp-2 text-sm text-white/55">{p.excerpt}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

/** /blog/:slug — article page with reading progress bar. */
export function BlogPost({ slug }: { slug: string }) {
  const { navigate } = useStore();
  const post = getPost(slug);
  if (!post) return null;
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24">
      <motion.div
        className="fixed left-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-[#af915f] to-[#F5A623]"
        style={{ width: '100%', scaleX: 0 }}
        initial={false}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0 }}
        ref={(el) => {
          if (!el) return;
          const onScroll = () => {
            const h = document.documentElement;
            const p = h.scrollTop / (h.scrollHeight - h.clientHeight);
            el.style.transform = `scaleX(${p})`;
          };
          window.addEventListener('scroll', onScroll, { passive: true });
        }}
      />
      <section className="relative overflow-hidden pb-16 pt-32" style={{ background: post.hue }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-[#0b2d50]" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <button onClick={() => navigate({ name: 'blog' })} className="mb-8 flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white">
            <ArrowLeft size={16} /> All Articles
          </button>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-4 font-accent text-xs font-semibold uppercase tracking-[0.3em] text-[#fce1b6]">
            {post.category}
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            {post.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-5 text-sm text-white/70">
            {post.author} · {post.date} · {post.readTime} min read
          </motion.p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        {post.body.map((para, i) => (
          <Reveal key={i}>
            <p className="mb-6 text-lg leading-[1.9] text-white/70">{para}</p>
          </Reveal>
        ))}

        <Reveal className="mt-12 rounded-3xl border border-[#F5A623]/30 bg-[#F5A623]/[0.06] p-8 text-center">
          <p className="font-display text-xl font-bold text-white">Enjoyed this article?</p>
          <p className="mt-2 text-sm text-white/55">Get one like it in your inbox every week — free.</p>
          <form onSubmit={(e) => e.preventDefault()} className="mx-auto mt-5 flex max-w-sm gap-2">
            <input type="email" required placeholder="Email address" className="flex-1 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/35 outline-none focus:border-[#F5A623]" />
            <button className="rounded-full bg-[#F5A623] px-6 py-3 font-accent text-xs font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_20px_rgba(245,166,35,0.5)]">Join</button>
          </form>
        </Reveal>

        <div className="mt-16">
          <h3 className="mb-6 font-display text-2xl font-bold text-white">Keep Reading</h3>
          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((p) => (
              <button
                key={p.slug}
                onClick={() => navigate({ name: 'post', slug: p.slug })}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left transition-all hover:-translate-y-1 hover:border-[#F5A623]/40"
              >
                <span className="text-2xl">{p.emoji}</span>
                <p className="mt-3 font-display text-sm font-bold leading-snug text-white transition-colors group-hover:text-[#F5A623]">{p.title}</p>
                <p className="mt-1.5 text-xs text-white/40">{p.readTime} min read</p>
              </button>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
