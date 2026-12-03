export interface Post {
  slug: string; title: string; excerpt: string; category: string;
  date: string; readTime: number; emoji: string; hue: string; author: string; featured?: boolean;
  body: string[];
}

export const posts: Post[] = [
  {
    slug: 'health-wealth-happiness', title: 'Health + Wealth + Happiness: The ProfitPlus Formula',
    excerpt: 'Why true prosperity is a triangle — and how neglecting one corner collapses the other two.',
    category: 'Financial Literacy', date: 'Aug 20, 2026', readTime: 6, emoji: '⚖️',
    hue: 'linear-gradient(135deg,#0e3763,#F5A623)', author: 'Dr. D.D. DHONGADEpatil', featured: true,
    body: [
      'Every year, thousands of students ask me the same question: "Sir, which stock should I buy?" My answer surprises them. Before we talk about stocks, we talk about sleep, sugar and savings — in that order.',
      'Health is the first capital. A trader who sleeps five hours and runs on sugar is not trading — he is gambling with a tired brain. This is why CarePlus exists alongside ProfitPlus. The group was never a random collection of businesses; it is one philosophy expressed in thirteen ways.',
      'Wealth without health is a hospital bill with a bank balance. Wealth without happiness is a golden cage. The ProfitPlus formula is a triangle: strengthen one corner and the other two rise with it.',
      'Start small. Walk thirty minutes, save ten percent, read ten pages. Compounding works on habits long before it works on money.',
    ],
  },
  {
    slug: 'beginner-mistakes-trading', title: '7 Mistakes That Destroy Beginner Trading Accounts',
    excerpt: 'After mentoring 10,000+ students, the same seven patterns keep appearing. Here is the antidote to each.',
    category: 'Trading Strategies', date: 'Aug 12, 2026', readTime: 9, emoji: '🎯',
    hue: 'linear-gradient(135deg,#0e3763,#2f62d0)', author: 'Dr. D.D. DHONGADEpatil', featured: true,
    body: [
      'Mistake one: trading with money you cannot afford to lose. The market can smell desperation, and desperation makes you exit winners early and hold losers forever.',
      'Mistake two: no stop-loss. A trade without a stop is not a position; it is a prayer. Define your exit before your entry, always.',
      'Mistakes three to five: overtrading, oversized positions, and revenge trading after a loss. All three are the same disease — the belief that the market owes you something. It does not.',
      'Mistakes six and seven: following tips and skipping the journal. Your journal is the only mentor that never lies to you. Write every trade, review every week.',
      'The antidote is boring: a written plan, a 1% risk rule, and a journal. Boring is where the money is.',
    ],
  },
  {
    slug: 'jaggery-vs-sugar', title: 'Jaggery vs Sugar: What Our Farms Taught Us',
    excerpt: 'From sugarcane field to your kitchen — why we chose sulphur-free, sun-dried jaggery at CarePlus.',
    category: 'Health & Wellness', date: 'Aug 5, 2026', readTime: 5, emoji: '🌾',
    hue: 'linear-gradient(135deg,#065f46,#10B981)', author: 'CarePlus Team', featured: true,
    body: [
      'Refined white sugar travels through sulphur, phosphoric acid and bone char before it reaches your spoon. Our jaggery travels through one thing: sunlight.',
      'At our partner farms in Nashik district, cane juice is boiled in iron vessels, clarified with natural okra extract, and dried without a single chemical. The colour is darker. The taste is deeper. The minerals stay.',
      'Is jaggery "healthy sugar"? No — it is still sugar. But gram for gram it carries iron, magnesium and potassium that refined sugar stripped away, and its flavour means you naturally use less.',
      'Try the switch for thirty days: tea, coffee, sweets. Your tongue will refuse to go back.',
    ],
  },
  {
    slug: 'nashik-land-growth', title: 'Why Nashik\'s Growth Corridors Are the Decade\'s Land Story',
    excerpt: 'Infrastructure, industry and the Mumbai–Nashik axis: a data-backed look at plotted development.',
    category: 'Entrepreneurship', date: 'Jul 28, 2026', readTime: 8, emoji: '🏡',
    hue: 'linear-gradient(135deg,#78350f,#B98A3E)', author: 'DreamDwell Team',
    body: [
      'Every generation gets one land story in their region. For Nashik, that story is being written right now along its industrial and expressway corridors.',
      'Three forces are converging: the Mumbai–Nagpur expressway cutting travel time, industrial parks expanding employment, and a cultural shift toward plotted, low-density living after the apartment decade.',
      'But land rewards the careful. Title diligence, NA conversion and layout approval are not paperwork — they are the difference between an asset and a headache. That is why every DreamDwell project is vetted before it is marketed.',
    ],
  },
  {
    slug: 'student-success-story', title: 'From a Village Classroom to a Full-Time Trader: Rahul\'s Story',
    excerpt: 'Rahul joined our free literacy workshop in 2023. This year he traded his first full financial year in profit.',
    category: 'Success Stories', date: 'Jul 15, 2026', readTime: 7, emoji: '🌟',
    hue: 'linear-gradient(135deg,#4c1d95,#a78bfa)', author: 'EduCare Team',
    body: [
      'Rahul\'s first workshop had forty chairs and a projector that kept flickering. He sat in the last row and asked the sharpest question of the day: "Sir, what if I lose my father\'s money?"',
      'That question became his edge. Rahul traded small, journalled everything, and treated the 1% rule like religion. His first year was flat. His second was consistent. His third was the year people started asking him for tips — which he politely refuses to give.',
      'His advice to new students: "The course gave me the map. The journal gave me the mirror. You need both."',
    ],
  },
  {
    slug: 'ai-for-small-business', title: 'AI for Small Business: What Actually Works in 2026',
    excerpt: 'Beyond the hype — the three AI automations that pay for themselves in a small Indian business.',
    category: 'Company News', date: 'Jul 2, 2026', readTime: 6, emoji: '🤖',
    hue: 'linear-gradient(135deg,#092340,#2f62d0)', author: 'TechLIT Team',
    body: [
      'Small businesses do not need "AI transformation". They need three boring things: answering customers faster, billing without errors, and knowing their numbers.',
      'A WhatsApp assistant that answers FAQs in Marathi and Hindi recovered 30% of lost leads for one of our retail clients. Invoice automation saved a distributor twelve hours a week. A simple sales dashboard ended the "I think business is fine" era for a clinic.',
      'Start with one painful, repetitive task. Automate that. Measure it. Then find the next one.',
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export interface Testimonial {
  name: string; location: string; rating: number; text: string; language: string; venture: string;
}

export const testimonials: Testimonial[] = [
  { name: 'Rahul Shinde', location: 'Nashik', rating: 5, language: 'English', venture: 'ProfitPlus',
    text: 'I came for stock tips and stayed for the discipline. The 1% rule alone saved my account twice. Sir teaches trading like a science, not a lottery.' },
  { name: 'Sunita Pawar', location: 'Pune', rating: 5, language: 'Marathi', venture: 'CarePlus',
    text: 'केअरप्लसचा गूळ घेऊन दोन वर्षे झाली. चव, गुणवत्ता — सगळं घरचं वाटतं. आता घरी साखरच येत नाही.' },
  { name: 'Priya Deshmukh', location: 'Aurangabad', rating: 5, language: 'English', venture: 'EduCare',
    text: 'Finished the Mastery Program in Marathi — finally a course in my language. The certificate and the community access were worth every rupee.' },
  { name: 'Prakash Jadhav', location: 'Mumbai', rating: 5, language: 'English', venture: 'DreamDwell',
    text: 'Booked a site visit on Saturday, had every document on my table by Tuesday. Clean title, clear answers. That\'s rare in land deals.' },
  { name: 'Vivek Kulkarni', location: 'Nashik', rating: 5, language: 'Hindi', venture: 'Technologies',
    text: 'हमारी दुकान की वेबसाइट और बिलिंग सॉफ्टवेयर — दोनों समय पर, बजट में। सपोर्ट के लिए फोन उठाते हैं, यही बड़ी बात है।' },
  { name: 'Anita Patil', location: 'Malegaon', rating: 4, language: 'English', venture: 'Kitchen',
    text: 'Dakshata Kitchen catered my daughter\'s thread ceremony for 300 guests. The puran poli disappeared first. Homestyle, exactly as promised.' },
  { name: 'Sandeep More', location: 'Jalgaon', rating: 5, language: 'English', venture: 'ProfitPlus',
    text: 'The mentorship sessions are worth 10x the fee. Sir reviewed my journal line by line and found the leak in my trading within minutes.' },
  { name: 'Kavita Aher', location: 'Nashik', rating: 5, language: 'Marathi', venture: 'CarePlus',
    text: 'चहा पावडर रोज वापरते. उकळताच सगळ्या घराला सुगंध येतो. कुटुंबाच्या आरोग्यासाठी छान निर्णय ठरला.' },
  { name: 'Imran Sheikh', location: 'Dhule', rating: 5, language: 'English', venture: 'TechLIT',
    text: 'Their WhatsApp bot answers my customers in three languages while I sleep. Best investment my store has made this year.' },
  { name: 'Meera Chavan', location: 'Pune', rating: 5, language: 'English', venture: 'EduCare',
    text: 'The weekly live sessions keep me accountable. I have finished courses before, but this is the first one where I actually trade now.' },
];
