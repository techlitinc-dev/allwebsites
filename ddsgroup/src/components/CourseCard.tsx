import { motion } from 'framer-motion';
import { Clock, Play, Star, Users } from 'lucide-react';
import { formatINR } from '@/data/products';
import type { Course } from '@/data/courses';
import { useStore } from '@/store/StoreContext';

export default function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const { navigate } = useStore();
  const levelColor = { Beginner: 'bg-emerald-500/20 text-emerald-300', Intermediate: 'bg-amber-500/20 text-amber-300', Advanced: 'bg-rose-500/20 text-rose-300' }[course.level];

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10 }}
      onClick={() => navigate({ name: 'course', slug: course.slug })}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition-colors duration-500 hover:border-[#F5A623]/60"
    >
      <div className="relative flex h-44 items-center justify-center overflow-hidden" style={{ background: course.hue }}>
        <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <span className="text-5xl transition-transform duration-500 group-hover:scale-110">{course.emoji}</span>
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-500 group-hover:bg-black/40 group-hover:opacity-100">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/60 bg-white/10 backdrop-blur transition-transform duration-500 group-hover:scale-110">
            <Play size={20} className="ml-1 fill-white text-white" />
          </div>
        </div>
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${levelColor}`}>{course.level}</span>
      </div>

      <div className="p-5">
        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">{course.category}</p>
        <h3 className="mb-2 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#F5A623]">{course.title}</h3>
        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-white/55">{course.short}</p>
        <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-white/50">
          <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
          <span className="flex items-center gap-1"><Users size={12} /> {course.students.toLocaleString('en-IN')} students</span>
          <span className="flex items-center gap-1"><Star size={12} className="fill-[#F5A623] text-[#F5A623]" /> {course.rating}</span>
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-[#F5A623]">{formatINR(course.price)}</span>
            {course.compareAt && <span className="text-xs text-white/35 line-through">{formatINR(course.compareAt)}</span>}
          </div>
          <span className="rounded-full bg-[#F5A623] px-4 py-1.5 font-accent text-[11px] font-bold uppercase tracking-wider text-[#0b2d50] transition-shadow group-hover:shadow-[0_0_18px_rgba(245,166,35,0.5)]">
            Enroll Now
          </span>
        </div>
      </div>
    </motion.div>
  );
}
