import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Search, X } from 'lucide-react';
import { team, teamDepartments, type TeamMember } from '@/data/team';
import { Reveal, SectionHeading } from '@/components/ui-primitives';

/** Avatar: photo with elegant gradient-monogram fallback on error. */
function MemberPhoto({ m, size = 'card' }: { m: TeamMember; size?: 'card' | 'modal' }) {
  const [failed, setFailed] = useState(false);
  const dims = size === 'modal' ? 'h-72 w-72' : 'h-full w-full';

  if (failed) {
    return (
      <div className={`relative ${dims} flex items-center justify-center overflow-hidden`} style={{ background: m.gradient }}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.5), transparent 55%)' }} />
        <span className="font-display text-5xl font-extrabold text-white drop-shadow-lg">{m.initials}</span>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
      </div>
    );
  }

  return (
    <img
      src={m.photo}
      alt={m.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`${dims} object-cover object-top`}
    />
  );
}

/** Rich profile modal. */
function ProfileModal({ member, onClose }: { member: TeamMember; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#00182e]/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#F5A623]/30 bg-[#0b2d50] shadow-[0_0_80px_rgba(245,166,35,0.25)]"
      >
        {/* top accent */}
        <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-[#F5A623] to-transparent" />
        <button
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-4 top-5 z-10 rounded-full border border-white/15 bg-black/30 p-2 text-white/80 transition-colors hover:border-[#F5A623] hover:text-[#F5A623]"
        >
          <X size={18} />
        </button>

        <div className="grid gap-6 p-8 sm:grid-cols-[220px_1fr] sm:p-10">
          <div>
            <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-2xl border border-white/10 sm:mx-0">
              <MemberPhoto m={member} size="modal" />
            </div>
            <p className="mt-4 text-center font-accent text-[10px] uppercase tracking-[0.3em] text-[#F5A623] sm:text-left">
              {member.department} · Since {member.joined}
            </p>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">{member.name}</h3>
            <p className="mt-1 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">{member.role}</p>
            <p className="mt-4 leading-relaxed text-white/65">{member.bio}</p>
            <blockquote className="mt-5 border-l-2 border-[#F5A623] pl-4 font-display text-base italic text-[#fce1b6]">
              "{member.quote}"
            </blockquote>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`mailto:${member.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] px-5 py-2.5 font-accent text-xs font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]"
              >
                <Mail size={14} /> Email
              </a>
              <span className="inline-flex items-center rounded-full border border-white/15 px-5 py-2.5 text-xs text-white/60">
                {member.languages}
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TeamSection() {
  const [dept, setDept] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<TeamMember | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return team.filter((m) => {
      const matchDept = dept === 'All' || m.department === dept;
      const matchQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q);
      return matchDept && matchQuery;
    });
  }, [dept, query]);

  return (
    <div className="relative mt-28">
      <SectionHeading eyebrow="The People" title="The Minds Behind the Group" />

      <Reveal className="mx-auto mb-10 max-w-2xl text-center">
        <p className="text-lg leading-relaxed text-white/60">
          Fifteen people. Thirteen ventures. One promise — that health, wealth and happiness
          are skills, and we will teach them to anyone who shows up.
        </p>
      </Reveal>

      {/* Filter pills + search */}
      <Reveal className="mb-12 flex flex-col items-center gap-5">
        <div className="flex flex-wrap justify-center gap-2.5">
          {teamDepartments.map((d) => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={`rounded-full border px-4 py-2 font-accent text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 ${
                dept === d
                  ? 'border-[#F5A623] bg-[#F5A623] text-[#0b2d50] shadow-[0_0_20px_rgba(245,166,35,0.4)]'
                  : 'border-white/15 bg-white/[0.03] text-white/65 hover:border-[#F5A623]/60 hover:text-[#F5A623]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="relative w-full max-w-md">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, role or team..."
            className="w-full rounded-full border border-white/15 bg-white/[0.04] py-3 pl-11 pr-5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623] focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]"
          />
        </div>
      </Reveal>

      {/* Team grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((m, i) => (
              <motion.button
                layout
                key={m.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelected(m)}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-left backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623]/50 hover:shadow-[0_20px_60px_-12px_rgba(245,166,35,0.25)]"
              >
                {/* gold sheen on hover */}
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'radial-gradient(600px circle at 50% 0%, rgba(245,166,35,0.12), transparent 45%)' }} />

                <div className="relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-white/10">
                  <MemberPhoto m={m} />
                  {/* gradient scrim */}
                  <div className="scrim-keep absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#00182e] via-[#00182e]/45 to-transparent" />
                  {/* department badge */}
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#F5A623] backdrop-blur">
                    {m.department}
                  </span>
                  {/* name plate */}
                  <div className="photo-caption absolute inset-x-4 bottom-4">
                    <p className="font-display text-lg font-bold text-white">{m.name}</p>
                    <p className="mt-0.5 font-accent text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F5A623]">
                      {m.role}
                    </p>
                  </div>
                  {/* view hint */}
                  <div className="absolute inset-0 flex items-end justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-[#F5A623] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0b2d50] shadow-lg">
                      View Profile
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center text-white/40">
          No team members match "{query}". Try a different name or team.
        </motion.p>
      )}

      <AnimatePresence>
        {selected && <ProfileModal member={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
