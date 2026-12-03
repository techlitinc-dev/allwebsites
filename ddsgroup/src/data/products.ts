export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'books' | 'courses' | 'organic' | 'merchandise' | 'digital';
  short: string;
  description: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  badge?: string;
  emoji: string;
  hue: string; // gradient accent for mock visual
  stock: number;
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'p1', slug: 'powerplus-book', name: "DD's PowerPlus — The Book", category: 'books',
    short: 'The bestselling guide to wealth, health and happiness by Dr. D.D. DHONGADEpatil.',
    description: "DD's PowerPlus distils Dr. D.D. DHONGADEpatil's decade of market experience and life philosophy into one practical volume — trading psychology, money habits and the Health + Wealth + Happiness framework. Available in paperback and hardcover, in English, Hindi and Marathi.",
    price: 399, compareAt: 599, rating: 4.8, reviews: 1240, badge: 'Bestseller', emoji: '📖',
    hue: 'linear-gradient(135deg,#0e3763,#0b2d50)', stock: 240, featured: true,
  },
  {
    id: 'p2', slug: 'careplus-tea', name: 'CarePlus Herbal Tea Powder', category: 'organic',
    short: 'Immunity-boosting herbal tea blend — ginger, tulsi, lemongrass. 250g pack.',
    description: 'A traditional Maharashtrian blend of dried ginger, tulsi, lemongrass and spices, stone-ground in small batches. No added colour, no preservatives. FSSAI certified. Brew one spoon in hot water or milk for a naturally energising cup.',
    price: 249, compareAt: 299, rating: 4.9, reviews: 860, badge: 'Organic', emoji: '🍵',
    hue: 'linear-gradient(135deg,#065f46,#10B981)', stock: 500, featured: true,
  },
  {
    id: 'p3', slug: 'careplus-jaggery', name: 'CarePlus Organic Jaggery Powder', category: 'organic',
    short: 'Chemical-free, sun-dried organic jaggery powder — 1kg family pack.',
    description: 'Made from single-origin sugarcane from partner farms in Nashik district, processed without sulphur or chemicals. Naturally rich in iron and minerals. Perfect daily replacement for refined sugar.',
    price: 179, compareAt: 220, rating: 4.7, reviews: 1530, badge: 'Farm Fresh', emoji: '🍯',
    hue: 'linear-gradient(135deg,#92400e,#F5A623)', stock: 620, featured: true,
  },
  {
    id: 'p4', slug: 'trading-course-bundle', name: 'Trading Mastery Course Bundle', category: 'courses',
    short: 'All 4 flagship trading courses + 3 months mentorship community access.',
    description: 'The complete ProfitPlus learning path: Stock Market Mastery, Technical Analysis Pro, Risk & Money Management and Trading Psychology — plus 3 months of community access and weekly live doubt sessions.',
    price: 14999, compareAt: 24999, rating: 4.9, reviews: 640, badge: 'Save 40%', emoji: '📈',
    hue: 'linear-gradient(135deg,#0e3763,#F5A623)', stock: 999, featured: true,
  },
  {
    id: 'p5', slug: 'profitplus-tshirt', name: 'ProfitPlus Premium T-Shirt', category: 'merchandise',
    short: '240 GSM cotton tee with the golden P+ monogram. Navy / Black.',
    description: 'Heavyweight combed cotton tee with a minimal golden P+ chest print. Pre-shrunk, bio-washed, made for everyday traders and dreamers.',
    price: 699, compareAt: 999, rating: 4.6, reviews: 210, emoji: '👕',
    hue: 'linear-gradient(135deg,#111827,#374151)', stock: 85,
  },
  {
    id: 'p6', slug: 'trading-journal', name: 'Pro Trading Journal (Digital)', category: 'digital',
    short: 'Digital trading journal + risk calculator templates used by our desk.',
    description: 'The exact spreadsheet system used by the ProfitPlus desk — trade logging, R-multiple analytics, equity curve charts and position-size calculators. Instant download, lifetime updates.',
    price: 499, compareAt: 999, rating: 4.8, reviews: 430, badge: 'Instant', emoji: '📊',
    hue: 'linear-gradient(135deg,#0f766e,#2f62d0)', stock: 9999,
  },
  {
    id: 'p7', slug: 'powerplus-ebook', name: "DD's PowerPlus — eBook (PDF)", category: 'digital',
    short: 'Instant digital edition of the PowerPlus book in English, Hindi & Marathi.',
    description: 'The complete PowerPlus book in beautifully typeset PDF + EPUB. Three language editions included in one purchase. Instant delivery to your email and dashboard.',
    price: 149, compareAt: 299, rating: 4.7, reviews: 980, emoji: '📱',
    hue: 'linear-gradient(135deg,#1c3b7d,#2f62d0)', stock: 9999,
  },
  {
    id: 'p8', slug: 'careplus-gift-box', name: 'CarePlus Festive Gift Box', category: 'organic',
    short: 'Jaggery, herbal tea, turmeric & forest honey in a hand-crafted gift box.',
    description: 'A curated festive box: 500g organic jaggery powder, 100g herbal tea, 250g raw turmeric and 250g forest honey — packed in a hand-crafted reusable box. Ideal for Diwali and corporate gifting.',
    price: 899, compareAt: 1199, rating: 4.9, reviews: 150, badge: 'Limited', emoji: '🎁',
    hue: 'linear-gradient(135deg,#7c2d12,#ea580c)', stock: 40,
  },
  {
    id: 'p9', slug: 'dd-mug', name: '"Dream Big" Ceramic Mug', category: 'merchandise',
    short: 'Gloss-black mug with the founder\'s mantra in gold lettering.',
    description: '350ml premium ceramic mug, gloss black with gold "Dream Big, Become Successful, Empower Others" lettering. Microwave & dishwasher safe.',
    price: 349, compareAt: 499, rating: 4.5, reviews: 96, emoji: '☕',
    hue: 'linear-gradient(135deg,#0c0a09,#af915f)', stock: 130,
  },
];

export const getProduct = (slugOrId: string) => products.find((p) => p.slug === slugOrId || p.id === slugOrId);
export const formatINR = (n: number) => '₹' + n.toLocaleString('en-IN');

