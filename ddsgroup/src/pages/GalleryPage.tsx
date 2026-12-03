import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Calendar, ChevronLeft, ChevronRight, Eye, Filter, Sparkles, Trophy, X } from 'lucide-react';
import { Reveal } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';
import { assetUrl } from '@/lib/utils';

export interface GalleryItem {
  id: string;
  title: string;
  year: string;
  category: 'Awards & Recognition' | 'Grand Ceremonies' | 'Launches & Summits' | 'Corporate Galas' | 'Farm & Site Visits';
  image?: string;
  emoji: string;
  hue: string;
  description: string;
  highlights: string[];
}

export const galleryData: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Global Business Excellence Award 2025',
    year: '2025',
    category: 'Awards & Recognition',
    image: assetUrl('/images/gallery/award_2025.png'),
    emoji: '🏆',
    hue: 'linear-gradient(135deg, #0b2d50, #F5A623)',
    description: 'Dr. D.D. DHONGADEpatil receiving the prestigious Global Business Excellence Award for outstanding contribution to financial literacy and regional enterprise development.',
    highlights: ['Honoured at Mumbai Grand Convention', '10,000+ Students Impacted', 'Keynote Address on Financial Empowerment'],
  },
  {
    id: 'g2',
    title: 'D.D. DHONGADEpatil Group Headquarters Inauguration',
    year: '2018',
    category: 'Grand Ceremonies',
    image: assetUrl('/images/gallery/inauguration_2018.png'),
    emoji: '🏛️',
    hue: 'linear-gradient(135deg, #00182e, #0e3763)',
    description: 'The historic ribbon-cutting ceremony marking the official inception of the D.D. DHONGADEpatil Group headquarters in Nashik, laying the foundation for 13 successful ventures.',
    highlights: ['Founding Ceremony', 'Attended by 500+ Regional Leaders', 'Launch of Group Vision 2030'],
  },
  {
    id: 'g3',
    title: "National Launch of 'PowerPlus' Book",
    year: '2024',
    category: 'Launches & Summits',
    image: assetUrl('/images/gallery/book_launch_2024.png'),
    emoji: '📚',
    hue: 'linear-gradient(135deg, #0b2d50, #2f62d0)',
    description: "The grand book launch ceremony of 'PowerPlus' by Dr. D.D. DHONGADEpatil, releasing nationwide in English, Hindi, and Marathi to unanimous acclaim.",
    highlights: ['Nationwide Bestseller Launch', '3 Language Editions Unveiled', 'Special Keynote by Renowned Authors'],
  },
  {
    id: 'g4',
    title: 'Annual Executive Leadership Gala 2026',
    year: '2026',
    category: 'Corporate Galas',
    image: assetUrl('/images/gallery/annual_gala_2026.png'),
    emoji: '✨',
    hue: 'linear-gradient(135deg, #00182e, #F5A623)',
    description: 'A stellar celebration bringing together leaders, partners, and team members across all 13 ventures to toast to record annual milestones and future expansions.',
    highlights: ['13 Venture Teams Present', 'Excellence Awards Distribution', 'Grand Gala Dinner & Champagne Toast'],
  },
  {
    id: 'g5',
    title: "CarePlus & Agro Solutions Organic Farm Harvest",
    year: '2023',
    category: 'Farm & Site Visits',
    emoji: '🌾',
    hue: 'linear-gradient(135deg, #065f46, #84CC16)',
    description: 'Community harvest festival with partner farmers in Nashik district, celebrating 100% chemical-free sugarcane cultivation and direct farm-to-kitchen supply chains.',
    highlights: ['25+ Partner Farms Supported', 'FSSAI Certification Milestone', 'Direct Farmer Procurement Initiative'],
  },
  {
    id: 'g6',
    title: 'TechLIT AI & Enterprise Innovation Summit',
    year: '2024',
    category: 'Launches & Summits',
    emoji: '🤖',
    hue: 'linear-gradient(135deg, #00182e, #3b82f6)',
    description: 'Unveiling TechLIT AI Solutions’ enterprise automation tools and financial signal screeners for regional Indian SMEs and stock market professionals.',
    highlights: ['12 AI Products Demonstrated', 'Live Bot Automation Demos', '100+ Corporate Attendees'],
  },
  {
    id: 'g7',
    title: 'DreamDwell Luxury Estate Site Convocation',
    year: '2022',
    category: 'Farm & Site Visits',
    emoji: '🏡',
    hue: 'linear-gradient(135deg, #78350f, #B98A3E)',
    description: 'Guided weekend site visit with over 150 plot buyers and investors along Nashik’s prime growth corridors, delivering clear-title land plots.',
    highlights: ['120+ Acres Developed', 'Site Tour & Property Ceremony', 'Handover of Clear Title Deeds'],
  },
  {
    id: 'g8',
    title: 'Maharashtrian Business Leadership Trophy 2023',
    year: '2023',
    category: 'Awards & Recognition',
    emoji: '🎖️',
    hue: 'linear-gradient(135deg, #0b2d50, #eab308)',
    description: 'Awarded Maharashtra Business Icon of the Year for pioneering rural employment, financial education, and multi-industry entrepreneurial excellence.',
    highlights: ['State Leadership Recognition', 'Felicitation by Industry Ministers', 'Wide Media & Press Coverage'],
  },
  {
    id: 'g9',
    title: 'EduCare Annual Convocation & Certification Day',
    year: '2021',
    category: 'Grand Ceremonies',
    emoji: '🎓',
    hue: 'linear-gradient(135deg, #1c3b7d, #2f62d0)',
    description: 'Graduation ceremony celebrating 2,500+ students completing technical analysis and career skill development tracks with verified credentials.',
    highlights: ['2,500+ Certified Graduates', 'Mentorship Alumni Meet', 'Scholarship Announcement'],
  },
  {
    id: 'g10',
    title: 'ProfitPlus 5,000 Traders Milestone Gala',
    year: '2020',
    category: 'Corporate Galas',
    emoji: '📈',
    hue: 'linear-gradient(135deg, #0b2d50, #10b981)',
    description: 'Milestone ceremony celebrating 5,000 active students trained in stock market trading systems across Tier-2 and Tier-3 cities in Maharashtra.',
    highlights: ['5,000 Student Benchmark', 'Live Trading Floor Experience', 'Trader Hall of Fame Awards'],
  },
];

export const yearsList = ['All', '2018', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];
export const categoriesList = [
  'All',
  'Awards & Recognition',
  'Grand Ceremonies',
  'Launches & Summits',
  'Corporate Galas',
  'Farm & Site Visits',
];

export default function GalleryPage() {
  const { navigate } = useStore();
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeItemIndex, setActiveItemIndex] = useState<number | null>(null);

  const filteredItems = galleryData.filter((item) => {
    const matchesYear = selectedYear === 'All' || item.year === selectedYear;
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesYear && matchesCategory;
  });

  const activeItem = activeItemIndex !== null ? filteredItems[activeItemIndex] : null;

  const handleNext = () => {
    if (activeItemIndex !== null) {
      setActiveItemIndex((activeItemIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = () => {
    if (activeItemIndex !== null) {
      setActiveItemIndex((activeItemIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0b2d50] pb-28 pt-32 text-white">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#00182e] via-transparent to-[#00182e] opacity-80" />
      <div className="pointer-events-none absolute right-10 top-24 h-96 w-96 rounded-full bg-[#F5A623]/10 blur-[130px]" />
      <div className="pointer-events-none absolute left-10 top-1/2 h-96 w-96 rounded-full bg-[#0b2d50]/40 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header section */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#F5A623]/40 bg-[#F5A623]/10 px-4 py-1.5 font-accent text-xs font-bold uppercase tracking-widest text-[#F5A623]"
          >
            <Sparkles size={14} /> Company Journey & Milestones (2018 — Present)
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Moments of Excellence & Vision
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-white/70 sm:text-base"
          >
            Witness the extraordinary journey of D.D. DHONGADEpatil Group of Companies. From early inaugurations to state honors, book releases, and grand corporate galas.
          </motion.p>
        </div>

        {/* Timeline banner */}
        <Reveal className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-[#00182e]/80 p-6 backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#F5A623]">
              <Trophy size={18} /> Company Milestone Timeline
            </h3>
            <span className="text-xs text-white/45">2018 — 2026 Journey</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { year: '2018', label: 'Group HQ Inception' },
              { year: '2020', label: '5k+ Traders Milestone' },
              { year: '2022', label: 'Tech & Realty Launch' },
              { year: '2023', label: 'State Business Icon' },
              { year: '2024', label: 'PowerPlus Book Launch' },
              { year: '2025-26', label: 'Global Leadership Gala' },
            ].map((m) => (
              <div key={m.year} className="group cursor-pointer rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-all hover:border-[#F5A623]/60 hover:bg-[#F5A623]/10">
                <span className="font-display text-lg font-bold text-[#F5A623]">{m.year}</span>
                <p className="mt-1 text-xs text-white/70 group-hover:text-white">{m.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Dual Filter Controls */}
        <div className="mt-10 space-y-5">
          {/* Yearwise Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 pr-2 font-accent text-xs font-bold uppercase tracking-wider text-white/50">
              <Calendar size={14} className="text-[#F5A623]" /> Year:
            </span>
            {yearsList.map((year) => {
              const active = selectedYear === year;
              return (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`rounded-full px-4 py-1.5 font-accent text-xs font-semibold tracking-wider transition-all duration-300 ${
                    active
                      ? 'bg-[#F5A623] text-[#00182e] shadow-[0_0_20px_rgba(245,166,35,0.4)]'
                      : 'border border-white/15 bg-white/5 text-white/70 hover:border-[#F5A623]/50 hover:text-white'
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>

          {/* Eventwise Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 pr-2 font-accent text-xs font-bold uppercase tracking-wider text-white/50">
              <Filter size={14} className="text-[#F5A623]" /> Event Type:
            </span>
            {categoriesList.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-1.5 font-accent text-xs font-semibold tracking-wider transition-all duration-300 ${
                    active
                      ? 'bg-[#F5A623] text-[#00182e] shadow-[0_0_20px_rgba(245,166,35,0.4)]'
                      : 'border border-white/15 bg-white/5 text-white/70 hover:border-[#F5A623]/50 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => setActiveItemIndex(idx)}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623]/60 hover:shadow-[0_16px_36px_rgba(0,24,46,0.8)]"
              >
                {/* Year tag badge */}
                <div className="absolute left-4 top-4 z-20 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#00182e]/70 px-3 py-1 text-xs font-bold text-[#F5A623] backdrop-blur">
                  <Award size={12} /> {item.year}
                </div>

                {/* Category tag */}
                <div className="absolute right-4 top-4 z-20 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
                  {item.category.split(' ')[0]}
                </div>

                {/* Visual Image / Gradient Box */}
                <div className="relative h-64 w-full overflow-hidden bg-black/40">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center text-7xl transition-transform duration-700 group-hover:scale-125"
                      style={{ background: item.hue }}
                    >
                      {item.emoji}
                    </div>
                  )}
                  {/* Subtle hover gradient scrim */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#00182e] via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

                  {/* Expand view indicator overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="flex items-center gap-2 rounded-full border border-[#F5A623]/60 bg-[#00182e]/80 px-4 py-2 font-accent text-xs font-bold uppercase tracking-wider text-[#F5A623] backdrop-blur">
                      <Eye size={14} /> View Full Detail
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#F5A623]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/65">
                    {item.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] font-semibold text-white/45">
                    <span>{item.category}</span>
                    <span className="text-[#F5A623] group-hover:underline">Explore →</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredItems.length === 0 && (
          <div className="my-16 text-center">
            <p className="text-lg text-white/60">No gallery items found for selected filter combination.</p>
            <button
              onClick={() => { setSelectedYear('All'); setSelectedCategory('All'); }}
              className="mt-4 rounded-full bg-[#F5A623] px-6 py-2.5 font-accent text-xs font-bold uppercase text-[#00182e]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom CTA section */}
        <Reveal className="mt-20 text-center">
          <div className="rounded-3xl border border-[#F5A623]/30 bg-gradient-to-r from-[#00182e] via-[#0b2d50] to-[#00182e] p-10">
            <h3 className="font-display text-2xl font-bold text-white">Be Part of Our Next Chapter</h3>
            <p className="mt-2 text-sm text-white/65">Connect with the D.D. DHONGADEpatil Group to explore partnerships, media inquiries, or venture opportunities.</p>
            <button
              onClick={() => navigate({ name: 'contact' })}
              className="mt-6 rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] px-8 py-3.5 font-accent text-xs font-bold uppercase tracking-wider text-[#00182e] transition-all hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]"
            >
              Get In Touch
            </button>
          </div>
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItemIndex(null)}
              className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-xl"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-4 z-[101] m-auto flex max-h-[90vh] max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#00182e] shadow-2xl md:inset-auto md:h-auto"
            >
              {/* Modal Header Controls */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-[#F5A623] px-3 py-1 font-display text-xs font-bold text-[#00182e]">
                    {activeItem.year}
                  </span>
                  <span className="text-xs font-medium text-white/60">{activeItem.category}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="rounded-full border border-white/15 p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="rounded-full border border-white/15 p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                    aria-label="Next"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <button
                    onClick={() => setActiveItemIndex(null)}
                    className="ml-2 rounded-full border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-red-500/30"
                    aria-label="Close"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="grid flex-1 overflow-y-auto md:grid-cols-2">
                {/* Media Container */}
                <div className="flex min-h-[300px] items-center justify-center bg-black/60 p-4">
                  {activeItem.image ? (
                    <img
                      src={activeItem.image}
                      alt={activeItem.title}
                      className="max-h-[60vh] w-full rounded-2xl object-contain shadow-xl"
                    />
                  ) : (
                    <div
                      className="flex h-64 w-full items-center justify-center rounded-2xl text-8xl shadow-xl md:h-80"
                      style={{ background: activeItem.hue }}
                    >
                      {activeItem.emoji}
                    </div>
                  )}
                </div>

                {/* Details Container */}
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-white">{activeItem.title}</h2>
                    <p className="mt-4 text-sm leading-relaxed text-white/75">{activeItem.description}</p>

                    <div className="mt-6 border-t border-white/10 pt-4">
                      <h4 className="font-accent text-xs font-bold uppercase tracking-wider text-[#F5A623]">Key Highlights:</h4>
                      <ul className="mt-3 space-y-2">
                        {activeItem.highlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-white/80">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-white/45">D.D. DHONGADEpatil Archive</span>
                    <button
                      onClick={() => navigate({ name: 'contact' })}
                      className="rounded-full bg-[#F5A623] px-5 py-2 font-accent text-xs font-bold uppercase text-[#00182e] hover:shadow-[0_0_18px_rgba(245,166,35,0.4)]"
                    >
                      Enquire Event Media
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
