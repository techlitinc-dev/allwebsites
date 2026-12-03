import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Award, CheckCircle2, ChevronDown, Clock, FileText, Globe, Play, Star, Users, Video } from 'lucide-react';
import { getCourse, type Lesson } from '@/data/courses';
import { formatINR } from '@/data/products';
import { Reveal } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';

const lessonIcon = (t: Lesson['type']) =>
  t === 'video' ? <Video size={14} /> : t === 'pdf' ? <FileText size={14} /> : t === 'live' ? <Globe size={14} /> : <CheckCircle2 size={14} />;

/** /courses/:slug — course detail with curriculum accordion + enroll card. */
export default function CoursePage({ slug }: { slug: string }) {
  const { navigate } = useStore();
  const course = getCourse(slug);
  const [open, setOpen] = useState(0);
  const [enrolled, setEnrolled] = useState(false);
  if (!course) return null;

  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24">
      {/* hero banner */}
      <section className="relative overflow-hidden pb-16 pt-32" style={{ background: course.hue }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-[#0b2d50]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <button onClick={() => navigate({ name: 'courses' })} className="mb-8 flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white">
            <ArrowLeft size={16} /> All Courses
          </button>
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <div>
              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-3 font-accent text-xs font-semibold uppercase tracking-[0.3em] text-[#fce1b6]">
                {course.category} · {course.level}
              </motion.p>
              <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                {course.title}
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-4 max-w-2xl text-lg text-white/75">
                {course.short}
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-6 flex flex-wrap items-center gap-5 text-sm text-white/80">
                <span className="flex items-center gap-1.5"><Star size={15} className="fill-[#F5A623] text-[#F5A623]" /> {course.rating}</span>
                <span className="flex items-center gap-1.5"><Users size={15} /> {course.students.toLocaleString('en-IN')} students</span>
                <span className="flex items-center gap-1.5"><Clock size={15} /> {course.duration}</span>
                <span className="flex items-center gap-1.5"><Play size={15} /> {course.lessonsCount} lessons</span>
                <span className="flex items-center gap-1.5"><Award size={15} /> Certificate</span>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-4 flex flex-wrap gap-2">
                {course.language.map((l) => (
                  <span key={l} className="rounded-full bg-black/30 px-3 py-1 text-xs text-white/80 backdrop-blur">{l}</span>
                ))}
              </motion.div>
            </div>

            {/* enroll card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="h-fit rounded-3xl border border-white/15 bg-[#0b2d50]/80 p-7 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-5 flex h-36 items-center justify-center rounded-2xl text-5xl" style={{ background: course.hue }}>
                {course.emoji}
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-3xl font-extrabold text-[#F5A623]">{formatINR(course.price)}</span>
                {course.compareAt && <span className="text-white/35 line-through">{formatINR(course.compareAt)}</span>}
              </div>
              <button
                onClick={() => setEnrolled(true)}
                disabled={enrolled}
                className="mt-5 w-full rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.5)] disabled:opacity-70"
              >
                {enrolled ? '✓ Enrolled — Check Email' : 'Enroll Now'}
              </button>
              <p className="mt-3 text-center text-xs text-white/45">Lifetime access · 7-day refund · Certificate included</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_360px]">
        <div>
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-white">About This Course</h2>
            <p className="mt-4 leading-relaxed text-white/60">{course.description}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <h2 className="font-display text-2xl font-bold text-white">What You'll Learn</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {course.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-sm text-white/70">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#10B981]" /> {o}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <h2 className="font-display text-2xl font-bold text-white">Curriculum</h2>
            <div className="mt-5 space-y-3">
              {course.curriculum.map((mod, mi) => (
                <div key={mod.title} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                  <button
                    onClick={() => setOpen(open === mi ? -1 : mi)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left"
                  >
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#F5A623]">Module {mi + 1}</p>
                      <p className="mt-0.5 font-semibold text-white">{mod.title}</p>
                    </div>
                    <ChevronDown size={18} className={`text-white/50 transition-transform duration-300 ${open === mi ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open === mi && (
                      <motion.div
                        initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <ul className="space-y-1 px-6 pb-4">
                          {mod.lessons.map((l) => (
                            <li key={l.title} className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-white/65 transition-colors hover:bg-white/5">
                              <span className="flex items-center gap-2.5">
                                <span className="text-[#F5A623]">{lessonIcon(l.type)}</span>
                                {l.title}
                                {l.preview && <span className="rounded-full bg-[#10B981]/15 px-2 py-0.5 text-[10px] font-bold text-[#10B981]">PREVIEW</span>}
                              </span>
                              <span className="text-xs text-white/40">{l.duration} min</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* instructor */}
        <Reveal delay={0.2}>
          <div className="h-fit rounded-3xl border border-white/10 bg-white/[0.04] p-7 lg:sticky lg:top-28">
            <p className="mb-5 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Your Instructor</p>
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F5A623]/50 bg-[#F5A623]/10 font-display text-xl font-bold text-[#fce1b6]">DD</div>
              <div>
                <p className="font-semibold text-white">Dr. D.D. DHONGADEpatil</p>
                <p className="text-xs text-white/50">Founder & Master Trader</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              8+ years in Indian markets, 10,000+ students mentored, author of DD's PowerPlus. Teaches in Hindi, Marathi and English.
            </p>
            <button
              onClick={() => navigate({ name: 'mentorship' })}
              className="mt-5 w-full rounded-full border border-[#F5A623]/50 py-3 font-accent text-xs font-bold uppercase tracking-wider text-[#F5A623] transition-all hover:bg-[#F5A623] hover:text-[#0b2d50]"
            >
              Book 1-on-1 Mentorship
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
