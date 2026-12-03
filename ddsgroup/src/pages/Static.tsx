import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Users, Video, MessageSquare, GraduationCap } from 'lucide-react';
import { formatINR } from '@/data/products';
import { Reveal, SectionHeading, CountUp } from '@/components/ui-primitives';
import VentureLogo from '@/components/VentureLogo';
import TeamSection from '@/components/TeamSection';
import { useStore } from '@/store/StoreContext';
import { assetUrl } from '@/lib/utils';

const timeline = [
  { year: '2018', title: 'The First Trade Desk', text: 'Dr. D.D. DHONGADEpatil begins teaching stock-market basics to a batch of 12 students in Nashik.' },
  { year: '2020', title: 'ProfitPlus Is Born', text: 'The flagship financial-literacy brand launches; the first 1,000 students enroll within a year.' },
  { year: '2022', title: 'CarePlus & the Farm Link', text: 'Organic jaggery and herbal teas go from partner farms to 1,000s of kitchens — Health joins Wealth.' },
  { year: '2024', title: 'Thirteen Ventures Strong', text: 'Real estate, media, technology, food and agriculture complete the Group\'s ecosystem.' },
  { year: '2026', title: 'The Digital Home', text: 'This platform launches — one home for every venture, course, product and story.' },
];

const mentorshipPrograms = [
  {
    id: 'one-on-one', icon: Video, name: 'One-on-One Mentorship', price: 1499, unit: 'per session',
    desc: 'Private video sessions with Dr. D.D. DHONGADEpatil — portfolio review, trade analysis and your questions, answered.',
    features: ['30 / 60 / 90 minute sessions', 'Google Meet video call', 'Pre-session questionnaire', 'Session recording & notes'],
  },
  {
    id: 'group', icon: Users, name: 'Group Mentorship', price: 999, unit: 'per month',
    desc: 'Weekly live group calls, market outlooks and a private community of serious learners.',
    features: ['Weekly live Q&A sessions', 'WhatsApp / Telegram community', 'Weekly market analysis', 'Peer learning circle'],
  },
  {
    id: 'premium', icon: Calendar, name: 'Premium 3-Month Program', price: 29999, unit: 'one-time',
    desc: 'The intensive track: daily market calls, personal trading plan and direct access for three full months.',
    features: ['Daily market analysis calls', 'Personal trading plan creation', 'Portfolio review every week', 'Direct WhatsApp access to Sir'],
  },
];

const slots = ['09:00 AM', '11:30 AM', '02:00 PM', '05:00 PM', '07:30 PM'];
const durations = [30, 60, 90];

/** /about — story, values, timeline. */
export function About() {
  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Our Story" title="The Group Behind the Name" />
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-[1.9] text-white/65">
            The D.D. DHONGADEpatil Group of Companies began with a single conviction: that prosperity —
            real, lasting, whole-family prosperity — is a skill, not a privilege. What started as a
            trading classroom in Nashik is today a family of thirteen ventures touching finance,
            education, land, technology, media, wellness, food and farming.
          </p>
        </Reveal>

        <div className="mx-auto mt-20 max-w-4xl">
          <SectionHeading eyebrow="The Journey" title="Milestones" />
          <div className="relative space-y-10 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-[#F5A623] before:to-transparent sm:before:left-1/2">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08}>
                <div className={`relative flex gap-6 sm:w-1/2 ${i % 2 ? 'sm:ml-auto sm:pl-10' : 'sm:flex-row-reverse sm:pr-10 sm:text-right'}`}>
                  <div className="absolute left-3 top-1.5 flex h-4 w-4 items-center justify-center sm:left-auto sm:[inset-inline-end:-9px]">
                    <span className={`h-3.5 w-3.5 rounded-full border-2 border-[#F5A623] bg-[#0b2d50] ${i % 2 ? 'sm:-translate-x-[9px] sm:[inset-inline-start:-25px] sm:relative' : ''}`} />
                  </div>
                  <div className="ml-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:ml-0">
                    <p className="font-display text-2xl font-extrabold text-[#F5A623]">{t.year}</p>
                    <p className="mt-1 font-semibold text-white">{t.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{t.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow="What Guides Us" title="Three Values, One Formula" />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { emoji: '💚', title: 'Health', text: 'CarePlus and our farm ventures exist because a prosperous family starts with a healthy one. Purity is non-negotiable.' },
              { emoji: '💰', title: 'Wealth', text: 'ProfitPlus and our finance ventures make the markets learnable — so wealth becomes a skill, not luck.' },
              { emoji: '😊', title: 'Happiness', text: 'Education, media, food and community: ventures designed to add joy and dignity to everyday life.' },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623]/40">
                  <span className="text-4xl">{v.emoji}</span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* The Team */}
        <TeamSection />

        <div className="mx-auto mt-20 max-w-4xl">
          <SectionHeading eyebrow="The Journey" title="Milestones" />
          <div className="relative space-y-10 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-[#F5A623] before:to-transparent sm:before:left-1/2">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.08}>
                <div className={`relative flex gap-6 sm:w-1/2 ${i % 2 ? 'sm:ml-auto sm:pl-10' : 'sm:flex-row-reverse sm:pr-10 sm:text-right'}`}>
                  <div className="absolute left-3 top-1.5 flex h-4 w-4 items-center justify-center sm:left-auto sm:[inset-inline-end:-9px]">
                    <span className={`h-3.5 w-3.5 rounded-full border-2 border-[#F5A623] bg-[#0b2d50] ${i % 2 ? 'sm:-translate-x-[9px] sm:[inset-inline-start:-25px] sm:relative' : ''}`} />
                  </div>
                  <div className="ml-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:ml-0">
                    <p className="font-display text-2xl font-extrabold text-[#F5A623]">{t.year}</p>
                    <p className="mt-1 font-semibold text-white">{t.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{t.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Founder signature component */
function FounderSignature() {
  return (
    <div className="my-2 flex flex-col items-center justify-center">
      <svg width="220" height="52" viewBox="0 0 220 52" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#F5A623]">
        <path d="M14 38C26 14 44 8 56 20C66 30 40 44 32 35C24 28 46 10 72 12C90 15 82 38 98 32C112 28 108 16 124 20C136 22 132 36 146 30C158 24 164 16 180 22C192 26 198 34 206 38" stroke="url(#sig-grad)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M20 44C52 42 112 45 190 41" stroke="url(#sig-grad)" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 3" />
        <defs>
          <linearGradient id="sig-grad" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F5A623" />
            <stop offset="0.5" stopColor="#fce1b6" />
            <stop offset="1" stopColor="#F5A623" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-serif text-[11px] italic tracking-widest text-[#fce1b6]/75">Dr. D.D. Dhongadepatil</span>
    </div>
  );
}

/** /founder — Dr. D.D. DHONGADEpatil full profile with Marathi Vasudhaiva Kutumbakam Vision/Mission and Mentorship Form. */
export function Founder() {
  const { navigate } = useStore();

  // Mentorship form state directly on founder page
  const [selectedProgram, setSelectedProgram] = useState('one-on-one');
  const [duration, setDuration] = useState(60);
  const [slot, setSlot] = useState<string | null>('11:30 AM');
  const [date, setDate] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [booked, setBooked] = useState(false);

  const stats = [
    { value: 8, suffix: '+', label: 'Years in Markets' },
    { value: 10000, suffix: '+', label: 'Students Mentored' },
    { value: 13, suffix: '', label: 'Ventures Founded' },
    { value: 3, suffix: '', label: 'Languages (Hindi, Marathi, Eng)' },
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;
    setBooked(true);
    setTimeout(() => {
      setBooked(false);
      setFullName('');
      setPhone('');
      setEmail('');
      setNotes('');
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Hero Section */}
        <div className="grid items-center gap-14 lg:grid-cols-[380px_1fr]">
          <Reveal>
            <div className="relative mx-auto w-fit">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-[#F5A623]/40 to-transparent blur-2xl" />
              <div className="relative flex h-[480px] w-[330px] flex-col items-center justify-center gap-4 rounded-[2rem] border border-[#F5A623]/50 bg-gradient-to-br from-[#0e3763] to-[#0b2d50] p-8 text-center shadow-[0_0_60px_rgba(245,166,35,0.2)]">
                <VentureLogo logo={assetUrl('/images/logos/main_group_logo.jpg')} monogram="DD" accent="#F5A623" size={140} alt="Dr. D.D. DHONGADEpatil" />
                <p className="font-display text-2xl font-bold text-white">Dr. D.D. DHONGADE<span className="text-[#F5A623]">patil</span></p>
                <p className="font-accent text-[10px] uppercase tracking-[0.3em] text-[#F5A623]">Founder & Chairman</p>
                {/* Signature */}
                <FounderSignature />
                <p className="text-xs italic leading-relaxed text-white/60">"Dream Big, Become Successful, and Empower Others to Succeed"</p>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#F5A623]">Founder Profile & Philosophy</p>
              <h1 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
                "Dream Big, Become Successful, and <span className="text-shimmer">Empower Others</span> to Succeed."
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
                From a humble classroom in Nashik to heading a corporate conglomerate of thirteen companies,
                <strong className="text-white"> Dr. D.D. DHONGADEpatil</strong> has pioneered a model of financial empowerment and holistic living.
                A master trader by craft and a dedicated mentor by calling, he has guided over 10,000 students in Hindi, Marathi, and English.
              </p>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08}>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-center">
                    <p className="font-display text-3xl font-extrabold text-white"><CountUp value={s.value} suffix={s.suffix} /></p>
                    <p className="mt-1.5 text-[11px] uppercase tracking-wider text-white/45">{s.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#mentorship-form" className="rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.5)]">
                  Book Mentorship Session
                </a>
                <button onClick={() => navigate({ name: 'products', tab: 'courses' })} className="rounded-full border border-white/25 px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#F5A623] hover:text-[#F5A623]">
                  Explore Trading Courses
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Detailed Founder Info */}
        <div className="mt-24">
          <SectionHeading eyebrow="Journey & Leadership" title="The Story of Empowerment" />
          <div className="grid gap-8 md:grid-cols-3">
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623]/40">
                <div className="mb-4 text-3xl">📈</div>
                <h3 className="font-display text-xl font-bold text-white">Financial Literacy Pioneer</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Recognizing that traditional education rarely teaches personal wealth creation, Dr. D.D. DHONGADEpatil designed simple, practical stock market strategies that allow everyday individuals and families to build lasting financial independence.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623]/40">
                <div className="mb-4 text-3xl">🏢</div>
                <h3 className="font-display text-xl font-bold text-white">13 Ecosystem Ventures</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Under his visionary guidance, the Group expanded across Finance, Education, Technology, Agriculture, Media, Real Estate, Food, and Automobiles — creating synergistic economic value for thousands of partners and patrons.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#F5A623]/40">
                <div className="mb-4 text-3xl">🌱</div>
                <h3 className="font-display text-xl font-bold text-white">Holistic Prosperity</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Believing that wealth without wellness is incomplete, he integrated organic agriculture (DD's Agro Solutions) and pure food staples (CarePlus & Dakshata Kitchen) into the core mandate of the Group.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* MARATHI VISION & MISSION — VASUDHAIVA KUTUMBAKAM */}
        <div className="mt-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#F5A623]/40 bg-gradient-to-br from-[#00182e] via-[#0b2d50] to-[#0e3763] p-8 text-center shadow-[0_0_50px_rgba(245,166,35,0.15)] sm:p-14">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#F5A623]/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#10B981]/10 blur-3xl" />

              <span className="font-accent text-xs font-bold uppercase tracking-[0.35em] text-[#F5A623]">
                आमचे ध्येय व उद्दिष्ट (Vision & Mission)
              </span>

              <h2 className="mt-4 font-display text-4xl font-extrabold text-[#fce1b6] sm:text-5xl md:text-6xl">
                "वसुधैव कुटुम्बकम्"
              </h2>
              <p className="mt-2 font-accent text-sm uppercase tracking-widest text-[#F5A623]/80">
                (The Whole World Is One Family)
              </p>

              <div className="mx-auto mt-10 grid max-w-5xl gap-8 text-left md:grid-cols-2">
                {/* Vision in Marathi */}
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5A623]/20 font-bold text-[#F5A623]">🎯</span>
                    <h3 className="font-display text-2xl font-bold text-white">ध्येय (Vision)</h3>
                  </div>
                  <p className="mt-4 font-body text-base leading-relaxed text-white/90">
                    "सर्व जगाला एक कुटुंब मानून (<strong>वसुधैव कुटुम्बकम्</strong>) समाजातील प्रत्येक घटकामध्ये आरोग्य, संपत्ती आणि आनंदाची समृद्धी निर्माण करणे आणि भारताला आर्थिकदृष्ट्या सक्षम बनवणे."
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-white/50 border-t border-white/10 pt-4">
                    Treating the entire world as one global family, striving to bring health, wealth, and happiness into every home across India and beyond.
                  </p>
                </div>

                {/* Mission in Marathi */}
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10B981]/20 font-bold text-[#10B981]">🚀</span>
                    <h3 className="font-display text-2xl font-bold text-white">उद्दिष्ट (Mission)</h3>
                  </div>
                  <p className="mt-4 font-body text-base leading-relaxed text-white/90">
                    "सोप्या भाषेत आर्थिक साक्षरता, व्यावसायिक कौशल्य शिक्षण, आधुनिक तंत्रज्ञान, सेंद्रिय कृषी उत्पादने आणि पारदर्शक सेवांच्या माध्यमातून प्रत्येक व्यक्तीला व कुटुंबाला स्वावलंबी आणि यशस्वी बनवणे."
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-white/50 border-t border-white/10 pt-4">
                    Empowering every individual through practical financial literacy, skill development, technology, organic farming, and honest business solutions.
                  </p>
                </div>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#F5A623]/30 bg-[#F5A623]/10 px-6 py-2">
                <span className="font-accent text-xs font-bold text-[#fce1b6]">आरोग्य + संपत्ती + आनंद = समृद्ध भारत</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* EMBEDDED MENTORSHIP FORM DIRECTLY ON FOUNDER PAGE */}
        <div id="mentorship-form" className="mt-28">
          <SectionHeading eyebrow="Direct Access & Guidance" title="Book a Mentorship Session with Dr. D.D. DHONGADEpatil" />

          {/* Mentorship Options Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {mentorshipPrograms.map((p, i) => {
              const Icon = p.icon;
              const active = selectedProgram === p.id;
              return (
                <Reveal key={p.id} delay={i * 0.1}>
                  <button
                    type="button"
                    onClick={() => setSelectedProgram(p.id)}
                    className={`relative h-full w-full rounded-3xl border p-8 text-left transition-all duration-500 ${
                      active ? 'border-[#F5A623] bg-[#F5A623]/[0.08] shadow-[0_0_36px_rgba(245,166,35,0.2)]' : 'border-white/10 bg-white/[0.04] hover:border-[#F5A623]/40'
                    }`}
                  >
                    {p.id === 'premium' && (
                      <span className="absolute -top-3 right-6 rounded-full bg-[#F5A623] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0b2d50]">Most Recommended</span>
                    )}
                    <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${active ? 'bg-[#F5A623] text-[#0b2d50]' : 'bg-white/10 text-[#F5A623]'}`}>
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">{p.desc}</p>
                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="font-display text-3xl font-extrabold text-[#F5A623]">{formatINR(p.price)}</span>
                      <span className="text-xs text-white/40">{p.unit}</span>
                    </div>
                    <ul className="mt-5 space-y-2.5">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-white/70">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#10B981]" /> {f}
                        </li>
                      ))}
                    </ul>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Interactive Booking Form Container */}
          <Reveal className="mt-12">
            <form onSubmit={handleBooking} className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
              <h3 className="text-center font-display text-2xl font-bold text-white">Schedule Your Session</h3>
              <p className="mt-2 text-center text-sm text-white/50">Direct consultation & personal trade desk review with Dr. D.D. DHONGADEpatil</p>

              {/* Form Input Fields */}
              <div className="mt-8 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-accent text-xs font-semibold uppercase tracking-wider text-[#F5A623]">Your Full Name *</label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-accent text-xs font-semibold uppercase tracking-wider text-[#F5A623]">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98220 00000"
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-accent text-xs font-semibold uppercase tracking-wider text-[#F5A623]">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. rahul@example.com"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623]"
                  />
                </div>
              </div>

              {/* Session Duration Selector (1-on-1) */}
              {selectedProgram === 'one-on-one' && (
                <div className="mt-8">
                  <p className="mb-3 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Session Duration</p>
                  <div className="flex gap-3">
                    {durations.map((d) => (
                      <button
                        type="button"
                        key={d}
                        onClick={() => setDuration(d)}
                        className={`flex-1 rounded-xl border py-3 font-accent text-sm font-semibold transition-all ${
                          duration === d ? 'border-[#F5A623] bg-[#F5A623]/15 text-[#F5A623]' : 'border-white/15 text-white/60 hover:border-white/30'
                        }`}
                      >
                        {d} min
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Date Picker */}
              <div className="mt-8">
                <p className="mb-3 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Preferred Date</p>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white outline-none transition-all [color-scheme:dark] focus:border-[#F5A623]"
                />
              </div>

              {/* Slot Selector */}
              <div className="mt-8">
                <p className="mb-3 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Available Time Slot</p>
                <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {slots.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSlot(s)}
                      className={`rounded-xl border py-3 font-accent text-xs font-semibold transition-all ${
                        slot === s ? 'border-[#F5A623] bg-[#F5A623] text-[#0b2d50]' : 'border-white/15 text-white/60 hover:border-[#F5A623]/50 hover:text-[#F5A623]'
                      }`}
                    >
                      <Clock size={12} className="mx-auto mb-1" /> {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes input */}
              <div className="mt-8">
                <label className="mb-1.5 block font-accent text-xs font-semibold uppercase tracking-wider text-[#F5A623]">What would you like to discuss with Dr. D.D. DHONGADEpatil?</label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Stock market portfolio review, trading strategy guidance, business partnership..."
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623]"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="mt-9 w-full rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] py-4 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.5)]"
              >
                {booked ? '✓ Request Sent — Sir\'s Desk Will Confirm Shortly' : 'Submit Mentorship Request'}
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

/** /contact — unified Contact & Mentorship page with form + info + booking widget. */
export function Contact({ initialTab }: { initialTab?: string }) {
  const [activeTab, setActiveTab] = useState<'contact' | 'mentorship'>(() => (initialTab === 'mentorship' ? 'mentorship' : 'contact'));

  // Mentorship state
  const [selectedProgram, setSelectedProgram] = useState('one-on-one');
  const [duration, setDuration] = useState(60);
  const [slot, setSlot] = useState<string | null>(null);
  const [date, setDate] = useState('');
  const [booked, setBooked] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="Reach Us & Direct Access" title="Contact & Mentorship" />

        {/* Tab Switcher */}
        <Reveal className="mb-12 flex justify-center gap-3">
          <button
            onClick={() => setActiveTab('contact')}
            className={`flex items-center gap-2 rounded-full border px-6 py-3 font-accent text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'contact'
                ? 'border-[#F5A623] bg-[#F5A623] text-[#0b2d50] shadow-[0_0_20px_rgba(245,166,35,0.4)]'
                : 'border-white/15 bg-white/[0.03] text-white/70 hover:border-[#F5A623]/60 hover:text-[#F5A623]'
            }`}
          >
            <MessageSquare size={16} /> General Enquiry & Contact
          </button>
          <button
            onClick={() => setActiveTab('mentorship')}
            className={`flex items-center gap-2 rounded-full border px-6 py-3 font-accent text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'mentorship'
                ? 'border-[#F5A623] bg-[#F5A623] text-[#0b2d50] shadow-[0_0_20px_rgba(245,166,35,0.4)]'
                : 'border-white/15 bg-white/[0.03] text-white/70 hover:border-[#F5A623]/60 hover:text-[#F5A623]'
            }`}
          >
            <GraduationCap size={16} /> Book Mentorship Session
          </button>
        </Reveal>

        {activeTab === 'contact' ? (
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input placeholder="Full Name" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623] focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]" />
                  <input placeholder="Phone" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623]" />
                </div>
                <input placeholder="Email" type="email" className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623]" />
                <select className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white/70 outline-none transition-all focus:border-[#F5A623] [&>option]:bg-[#0b2d50]">
                  <option>General Enquiry</option>
                  <option>Course / Mentorship</option>
                  <option>Franchise / Partnership</option>
                  <option>Real Estate (DreamDwell / Properties)</option>
                  <option>Bulk / Wholesale Orders</option>
                  <option>Media & Production</option>
                </select>
                <textarea placeholder="Your message..." rows={5} className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623]" />
                <button className="w-full rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.5)]">
                  Send Message
                </button>
              </form>
            </Reveal>
            <div className="space-y-4">
              {[
                ['📍', 'Head Office', 'DD House, Mumbai Naka, Nashik, Maharashtra 422001'],
                ['📞', 'Phone', '+91 98220 00000 (Mon–Sat, 9am–7pm)'],
                ['✉️', 'Email', 'hello@dddhongadepatil.in'],
                ['💬', 'WhatsApp', '+91 98220 00000 — fastest response'],
              ].map(([emoji, label, value], i) => (
                <Reveal key={label} delay={i * 0.08}>
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-[#F5A623]/40">
                    <span className="text-2xl">{emoji}</span>
                    <div>
                      <p className="font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">{label}</p>
                      <p className="mt-1.5 text-sm text-white/70">{value}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.35}>
                <div className="flex h-44 items-center justify-center rounded-2xl border border-white/10 bg-[#092340] text-sm text-white/40">
                  🗺️ Google Maps embed — arrives with backend integration
                </div>
              </Reveal>
            </div>
          </div>
        ) : (
          <div>
            <div className="grid gap-6 lg:grid-cols-3">
              {mentorshipPrograms.map((p, i) => {
                const Icon = p.icon;
                const active = selectedProgram === p.id;
                return (
                  <Reveal key={p.id} delay={i * 0.1}>
                    <button
                      onClick={() => setSelectedProgram(p.id)}
                      className={`relative h-full w-full rounded-3xl border p-8 text-left transition-all duration-500 ${
                        active ? 'border-[#F5A623] bg-[#F5A623]/[0.07] shadow-[0_0_36px_rgba(245,166,35,0.18)]' : 'border-white/10 bg-white/[0.04] hover:border-[#F5A623]/40'
                      }`}
                    >
                      {p.id === 'premium' && (
                        <span className="absolute -top-3 right-6 rounded-full bg-[#F5A623] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0b2d50]">Most Popular</span>
                      )}
                      <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${active ? 'bg-[#F5A623] text-[#0b2d50]' : 'bg-white/10 text-[#F5A623]'}`}>
                        <Icon size={22} />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">{p.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/55">{p.desc}</p>
                      <div className="mt-5 flex items-baseline gap-2">
                        <span className="font-display text-3xl font-extrabold text-[#F5A623]">{formatINR(p.price)}</span>
                        <span className="text-xs text-white/40">{p.unit}</span>
                      </div>
                      <ul className="mt-5 space-y-2.5">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-sm text-white/65">
                            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#10B981]" /> {f}
                          </li>
                        ))}
                      </ul>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Booking widget */}
            <Reveal className="mt-14">
              <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-sm sm:p-10">
                <h3 className="text-center font-display text-2xl font-bold text-white">Book Your Session</h3>
                <p className="mt-2 text-center text-sm text-white/50">Schedule a direct session with Dr. D.D. DHONGADEpatil</p>

                {selectedProgram === 'one-on-one' && (
                  <div className="mt-8">
                    <p className="mb-3 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Session Duration</p>
                    <div className="flex gap-3">
                      {durations.map((d) => (
                        <button
                          key={d}
                          onClick={() => setDuration(d)}
                          className={`flex-1 rounded-xl border py-3 font-accent text-sm font-semibold transition-all ${
                            duration === d ? 'border-[#F5A623] bg-[#F5A623]/10 text-[#F5A623]' : 'border-white/15 text-white/60 hover:border-white/30'
                          }`}
                        >
                          {d} min
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8">
                  <p className="mb-3 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Pick a Date</p>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white outline-none transition-all [color-scheme:dark] focus:border-[#F5A623]"
                  />
                </div>

                <div className="mt-8">
                  <p className="mb-3 font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Available Slots</p>
                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                    {slots.map((s) => (
                      <button
                        key={s}
                        onClick={() => setSlot(s)}
                        className={`rounded-xl border py-3 font-accent text-xs font-semibold transition-all ${
                          slot === s ? 'border-[#F5A623] bg-[#F5A623] text-[#0b2d50]' : 'border-white/15 text-white/60 hover:border-[#F5A623]/50 hover:text-[#F5A623]'
                        }`}
                      >
                        <Clock size={12} className="mx-auto mb-1" /> {s}
                      </button>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setBooked(true)}
                  disabled={!slot || !date || booked}
                  className="mt-9 w-full rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] py-4 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.5)] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {booked ? '✓ Request Sent — We\'ll Confirm Shortly' : 'Confirm Booking Request'}
                </motion.button>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </div>
  );
}
