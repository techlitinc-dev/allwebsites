import { assetUrl } from '@/lib/utils';

export type VentureCategory = 'Finance' | 'Education' | 'Technology' | 'Agriculture' | 'Lifestyle' | 'Media' | 'Real Estate' | 'Food';

export interface Venture {
  slug: string;
  name: string;
  shortName: string;
  monogram: string;
  logo: string;
  tagline: string;
  description: string;
  longDescription: string;
  vision: string;
  mission: string;
  category: VentureCategory;
  accent: string;        // hex accent color
  accentSoft: string;    // soft rgba tint
  cta: string;           // hero CTA label
  ctaTarget: 'shop' | 'courses' | 'contact';
  stats: { value: number; suffix: string; label: string }[];
  offerings: { title: string; desc: string; price?: string }[];
  testimonialVenture: string;
}

export const ventures: Venture[] = [
  {
    slug: 'profitplus',
    name: "DD's ProfitPlus",
    shortName: 'ProfitPlus',
    monogram: "DD's ProfitPlus",
    logo: assetUrl('/images/logos/dds_profitplus.jpg'),
    tagline: 'Health + Wealth + Happiness',
    description: 'Financial literacy, stock-market trading and wealth creation programs for every Indian family.',
    longDescription:
      "DD's ProfitPlus is the flagship financial-education and wealth-creation arm of the Group. From first-time investors in Tier-3 towns to seasoned traders in metro cities, ProfitPlus delivers structured trading systems, live market analysis and personal finance literacy — in Hindi, Marathi and English.",
    vision: 'A financially literate India where every household participates in wealth creation.',
    mission: 'Simplify the stock market. Systemise trading. Spread financial literacy to the last mile.',
    category: 'Finance',
    accent: '#F5A623',
    accentSoft: 'rgba(245,166,35,0.14)',
    cta: 'Explore Courses',
    ctaTarget: 'courses',
    stats: [
      { value: 10000, suffix: '+', label: 'Students Trained' },
      { value: 8, suffix: '+', label: 'Years in Markets' },
      { value: 500, suffix: '+', label: 'Live Sessions' },
    ],
    offerings: [
      { title: 'Stock Market Mastery Program', desc: 'Complete A-to-Z trading system with live market practice.', price: '₹9,999' },
      { title: 'Currency & Commodity Trading', desc: 'Forex, gold and crude strategies with risk frameworks.', price: '₹7,499' },
      { title: 'Financial Literacy Workshops', desc: 'Free community workshops across Maharashtra.', price: 'Free' },
      { title: 'Trading Journal & Toolkit', desc: 'Templates, calculators and screeners used by the desk.', price: '₹499' },
    ],
    testimonialVenture: 'ProfitPlus',
  },
  {
    slug: 'educare',
    name: "DD's EduCare",
    shortName: 'EduCare',
    monogram: "DD's EduCare",
    logo: assetUrl('/images/logos/dds_educare.jpg'),
    tagline: 'Learn. Grow. Certify.',
    description: 'Skill-development courses, structured training and certification for students and professionals.',
    longDescription:
      "DD's EduCare focuses on career-oriented training, professional certifications and practical skill building across finance, management and digital technologies — bridging academia and industry.",
    vision: 'Job-ready youth equipped with modern industry skills.',
    mission: 'Deliver affordable, high-impact skill certification programs.',
    category: 'Education',
    accent: '#2F62D0',
    accentSoft: 'rgba(47,98,208,0.14)',
    cta: 'Browse Programs',
    ctaTarget: 'courses',
    stats: [
      { value: 2500, suffix: '+', label: 'Graduates Certified' },
      { value: 15, suffix: '+', label: 'Skill Tracks' },
      { value: 92, suffix: '%', label: 'Placement Assistance' },
    ],
    offerings: [
      { title: 'Financial Analyst Certification', desc: 'Modelling, valuation and equity research track.', price: '₹14,999' },
      { title: 'Digital Business Foundations', desc: 'SEO, performance marketing and e-commerce setups.', price: '₹5,999' },
      { title: 'Corporate Soft-Skills Bootcamp', desc: 'Communication, presentation and interview prep.', price: '₹2,999' },
      { title: 'Tally & GST Accountant Track', desc: 'Hands-on filing, tally prime and tax compliance.', price: '₹4,499' },
    ],
    testimonialVenture: 'EduCare',
  },
  {
    slug: 'dreamwell',
    name: "DD's Dreamwell Destination",
    shortName: 'Dreamwell',
    monogram: "DD's Dreamwell Destination",
    logo: assetUrl('/images/logos/dds_dreamwell.jpg'),
    tagline: 'Crafting Modern Living Spaces',
    description: 'Luxury resorts, residential layouts and clear-title real-estate developments around Nashik.',
    longDescription:
      "DD's Dreamwell Destination acquires, plans and develops residential layouts, holiday home projects and commercial land parcels with 100% legal clarity, modern amenities and high appreciation potential.",
    vision: 'World-class, ecologically integrated living and leisure spaces in Maharashtra.',
    mission: 'Provide clear-title, high-value real estate opportunities built on trust.',
    category: 'Real Estate',
    accent: '#B98A3E',
    accentSoft: 'rgba(185,138,62,0.14)',
    cta: 'Book Site Visit',
    ctaTarget: 'contact',
    stats: [
      { value: 120, suffix: '+', label: 'Acres Developed' },
      { value: 450, suffix: '+', label: 'Plot Buyers' },
      { value: 4, suffix: '', label: 'Ongoing Projects' },
    ],
    offerings: [
      { title: 'Resort Plot Plots (Trimbak Road)', desc: 'Gated community with club, pool and 24/7 security.', price: 'From ₹12 L' },
      { title: 'Farmhouse Parcels (Igatpuri)', desc: 'Scenic mountain-view plots with water and power connections.', price: 'From ₹18 L' },
      { title: 'Commercial Frontage Lots', desc: 'Highway-touch land suitable for warehousing & retail.', price: 'On Request' },
      { title: 'Turnkey Villa Construction', desc: 'Architect-designed weekend homes built to order.', price: 'Custom' },
    ],
    testimonialVenture: 'Dreamwell',
  },
  {
    slug: 'techlit',
    name: "DD's TechLIT AI Solutions",
    shortName: 'TechLIT AI',
    monogram: "DD's TechLIT AI",
    logo: assetUrl('/images/logos/dds_techlit.jpg'),
    tagline: 'AI-Powered Growth Engine',
    description: 'Software solutions, AI automations, trading bots and custom web/mobile platforms for business.',
    longDescription:
      "DD's TechLIT AI Solutions builds modern software, custom web applications, algorithmic trading screeners, customer service bots and business workflow automations — enabling companies to scale efficiently.",
    vision: 'Democratise artificial intelligence and modern tech for Indian enterprises.',
    mission: 'Build reliable, modern software that drives real revenue and efficiency.',
    category: 'Technology',
    accent: '#3B82F6',
    accentSoft: 'rgba(59,130,246,0.14)',
    cta: 'Consult Tech Team',
    ctaTarget: 'contact',
    stats: [
      { value: 35, suffix: '+', label: 'Client Apps Built' },
      { value: 99.9, suffix: '%', label: 'Uptime SLA' },
      { value: 10, suffix: '+', label: 'Custom AI Bots' },
    ],
    offerings: [
      { title: 'Custom Web & Mobile Apps', desc: 'React, Next.js, Node.js and Flutter development.', price: 'Custom' },
      { title: 'Stock Market AI Screeners', desc: 'Automated breakout scanners and WhatsApp alert bots.', price: '₹1,999/mo' },
      { title: 'Enterprise CRM & ERP Setup', desc: 'Lead tracking, invoicing and inventory workflows.', price: '₹25,000+' },
      { title: 'AI Support Chatbots', desc: '24/7 customer query automation integrated with WhatsApp.', price: '₹4,999/mo' },
    ],
    testimonialVenture: 'TechLIT AI',
  },
  {
    slug: 'media',
    name: "DD's Media & Entertainment",
    shortName: 'Media & Ent',
    monogram: "DD's Media & Entertainment",
    logo: assetUrl('/images/logos/dds_media.jpg'),
    tagline: 'Stories That Inspire & Empower',
    description: 'Video production, event management, digital branding and corporate documentaries.',
    longDescription:
      "DD's Media & Entertainment produces high-impact video content, brand stories, educational shows and corporate events — giving voice to brands, entrepreneurs and social initiatives across Maharashtra.",
    vision: 'Impactful media content that informs, entertains and elevates society.',
    mission: 'Create world-class visual stories with authentic storytelling and top production values.',
    category: 'Media',
    accent: '#A78BFA',
    accentSoft: 'rgba(167,139,250,0.14)',
    cta: 'View Production Reel',
    ctaTarget: 'contact',
    stats: [
      { value: 150, suffix: '+', label: 'Videos Produced' },
      { value: 2, suffix: 'M+', label: 'Digital Views' },
      { value: 30, suffix: '+', label: 'Corporate Events' },
    ],
    offerings: [
      { title: 'Corporate Brand Documentaries', desc: 'Cinematic company story videos for investor & customer trust.', price: 'From ₹49,000' },
      { title: 'Social Media Video Retainers', desc: '12 Reels/Shorts per month with editing and scripts.', price: '₹19,999/mo' },
      { title: 'Event Coverage & Live Stream', desc: 'Multi-cam setup, 4K recording and live broadcasting.', price: '₹25,000/day' },
      { title: 'Podcast Studio Rental & Edits', desc: 'Acoustic studio with 4-mic setup and professional edit.', price: '₹2,500/hr' },
    ],
    testimonialVenture: 'Media & Ent',
  },
  {
    slug: 'd3motion',
    name: 'D3 Motion Pictures',
    shortName: 'D3 Motion',
    monogram: 'D3 Motion Pictures',
    logo: assetUrl('/images/logos/d3_motion_pictures.jpg'),
    tagline: 'Dream • Drama • Destination',
    description: 'Feature films, OTT content, music videos and regional cinema creation banner.',
    longDescription:
      'D3 Motion Pictures is the film production house under D.D. DHONGADEpatil Group dedicated to Marathi & Hindi cinema, script development, talent incubation and compelling narrative entertainment.',
    vision: 'A premier film studio celebrating powerful regional stories with global production standards.',
    mission: 'Produce high-quality, commercially successful films that resonate across demographics.',
    category: 'Media',
    accent: '#F5A623',
    accentSoft: 'rgba(245,166,35,0.14)',
    cta: 'Submit Script / Contact',
    ctaTarget: 'contact',
    stats: [
      { value: 3, suffix: '', label: 'Projects in Slate' },
      { value: 50, suffix: '+', label: 'Talents Network' },
      { value: 10, suffix: '+', label: 'Short Films' },
    ],
    offerings: [
      { title: 'Film Co-Production', desc: 'Equity funding, line production and distribution partnerships.', price: 'Strategic' },
      { title: 'Music Video Production', desc: 'End-to-end shoot, direction, color grading and distribution.', price: 'From ₹99,000' },
      { title: 'Script Coverage & Doctoring', desc: 'Professional feedback and scene refinement by writers.', price: '₹9,999' },
      { title: 'Line Production (Nashik / Konkan)', desc: 'Locations, permits, crew and equipment logistics.', price: 'Custom' },
    ],
    testimonialVenture: 'D3 Motion',
  },
  {
    slug: 'careplus',
    name: "DD's CarePlus",
    shortName: 'CarePlus',
    monogram: "DD's CarePlus",
    logo: assetUrl('/images/logos/dds_careplus.jpg'),
    tagline: 'Purity For Your Family',
    description: 'Organic foods, cold-pressed oils, natural wellness and daily-essential consumer products.',
    longDescription:
      "DD's CarePlus produces 100% natural, chemical-free kitchen staples including cold-pressed wood-ghani oils, organic jaggery, unrefined spices and wellness formulations direct from partner farms.",
    vision: 'Chemical-free kitchens in every Indian household.',
    mission: 'Source directly from farmers, process traditionally without preservatives, deliver pure health.',
    category: 'Food',
    accent: '#10B981',
    accentSoft: 'rgba(16,185,129,0.14)',
    cta: 'Shop CarePlus Products',
    ctaTarget: 'shop',
    stats: [
      { value: 12000, suffix: '+', label: 'Happy Families' },
      { value: 100, suffix: '%', label: 'Natural & Pure' },
      { value: 18, suffix: '+', label: 'Product Range' },
    ],
    offerings: [
      { title: 'Wood-Pressed Groundnut Oil (1L)', desc: 'Traditional wood-ghani extracted, zero additives.', price: '₹299' },
      { title: 'Organic Jaggery Powder (1kg)', desc: 'Chemical-free sugarcane jaggery rich in iron.', price: '₹149' },
      { title: 'Cold-Pressed Groundnut Oil (5L Jar)', desc: 'Bulk family pack for healthy cooking.', price: '₹1,399' },
      { title: 'Pure A2 Gir Cow Ghee (500ml)', desc: 'Traditional bilona method ghee from grass-fed cows.', price: '₹899' },
    ],
    testimonialVenture: 'CarePlus',
  },
  {
    slug: 'kitchen',
    name: 'Dakshata Kitchen',
    shortName: 'Dakshata Kitchen',
    monogram: 'Dakshata Kitchen',
    logo: assetUrl('/images/logos/dakshata_kitchen.jpg'),
    tagline: 'Authentic Maharashtrian Flavors',
    description: 'Hygiene-first cloud kitchen, catering services and traditional spice blends.',
    longDescription:
      'Dakshata Kitchen delivers wholesome, authentic Maharashtrian meals, tiffin services, corporate catering and house-blend spices cooked with CarePlus organic ingredients.',
    vision: 'The most trusted Maharashtrian food brand across home and corporate dining.',
    mission: 'Serve uncompromised taste, motherly care and 100% hygiene in every meal.',
    category: 'Food',
    accent: '#EA580C',
    accentSoft: 'rgba(234,88,12,0.14)',
    cta: 'Order Tiffin / Catering',
    ctaTarget: 'shop',
    stats: [
      { value: 500, suffix: '+', label: 'Daily Meals Served' },
      { value: 4.8, suffix: '/5', label: 'Customer Rating' },
      { value: 50, suffix: '+', label: 'Catering Events' },
    ],
    offerings: [
      { title: 'Monthly Executive Tiffin (Veg)', desc: '2 Chapati, Bhaji, Dal, Rice & Salads delivered daily.', price: '₹2,999/mo' },
      { title: 'Special Maharashtrian Thali', desc: 'Puran Poli, Ukdiche Modak, Katachi Amti & Pithla.', price: '₹199' },
      { title: 'Corporate Lunch Catering', desc: 'Custom buffet setups for 25 to 500 guests.', price: 'From ₹250/plate' },
      { title: 'Kanda-Lasun Masala (250g)', desc: 'House special spice blend ground fresh weekly.', price: '₹120' },
    ],
    testimonialVenture: 'Dakshata Kitchen',
  },
  {
    slug: 'technologies',
    name: "DD's Technologies",
    shortName: 'DD Tech',
    monogram: "DD's Technologies",
    logo: assetUrl('/images/logos/dds_technologies.jpg'),
    tagline: 'Hardware, Networks & Security',
    description: 'IT hardware sales, CCTV surveillance, server infrastructure and AMC support for offices.',
    longDescription:
      "DD's Technologies provides turnkey IT infrastructure services — including enterprise networking, biometric access, CCTV security systems, computer hardware sales and annual maintenance contracts (AMC) for offices and institutions.",
    vision: 'Seamless, secure digital infrastructure for expanding businesses.',
    mission: 'Deliver top-rated hardware and lightning-fast IT maintenance support.',
    category: 'Technology',
    accent: '#06B6D4',
    accentSoft: 'rgba(6,182,212,0.14)',
    cta: 'Get AMC Quote',
    ctaTarget: 'contact',
    stats: [
      { value: 200, suffix: '+', label: 'Offices Maintained' },
      { value: 1500, suffix: '+', label: 'CCTV Cameras Set' },
      { value: 2, suffix: 'hr', label: 'Average SLA Response' },
    ],
    offerings: [
      { title: '4K CCTV Security Kit (8-Cam)', desc: 'Hikvision setup with DVR, 2TB HDD and mobile view.', price: '₹24,999' },
      { title: 'Office IT Hardware Setup', desc: 'Desktop, dual monitors, UPS and structured cabling.', price: 'Custom' },
      { title: 'Annual IT Maintenance (AMC)', desc: 'Unlimited visits, hardware troubleshooting and backups.', price: 'From ₹1,200/pc/yr' },
      { title: 'Biometric Access Control', desc: 'Fingerprint & face-recognition door lock setup.', price: '₹8,499' },
    ],
    testimonialVenture: 'DD Tech',
  },
  {
    slug: 'enterprises',
    name: 'Dakshata Enterprises',
    shortName: 'Dakshata Ent',
    monogram: 'Dakshata Enterprises',
    logo: assetUrl('/images/logos/dakshata_enterprises.jpg'),
    tagline: 'Supply Chain & Procurement Partner',
    description: 'B2B supply chain, material procurement, logistics and government tender execution.',
    longDescription:
      'Dakshata Enterprises operates in B2B commodity procurement, industrial material supply, institutional supplies and government tender contract execution with reliable logistics across western India.',
    vision: 'A reliable, efficient B2B supply chain backbone for industries in Maharashtra.',
    mission: 'On-time delivery, competitive pricing and transparent contract execution.',
    category: 'Finance',
    accent: '#64748B',
    accentSoft: 'rgba(100,116,139,0.14)',
    cta: 'Inquire B2B Supply',
    ctaTarget: 'contact',
    stats: [
      { value: 50, suffix: '+', label: 'B2B Contracts' },
      { value: 100, suffix: '%', label: 'On-Time Delivery' },
      { value: 5, suffix: '+', label: 'Districts Covered' },
    ],
    offerings: [
      { title: 'Institutional Grain Supply', desc: 'Bulk wheat, rice and pulses supply for canteens.', price: 'B2B Rates' },
      { title: 'Packaging Material Procurement', desc: 'Corrugated boxes, tapes, liners and stretch wrap.', price: 'Wholesale' },
      { title: 'Contract Logistics & Haulage', desc: 'Dedicated truck fleets for intra-state cargo movement.', price: 'Per-trip / Monthly' },
      { title: 'Tender Documentation Support', desc: 'Pre-qualification filing and compliance management.', price: 'Retainer' },
    ],
    testimonialVenture: 'Dakshata Ent',
  },
  {
    slug: 'automobiles',
    name: "DD's Automobiles",
    shortName: 'Automobiles',
    monogram: "DD's Automobiles",
    logo: assetUrl('/images/logos/dds_automobiles.jpg'),
    tagline: 'Your Trusted Ride Partner',
    description: 'Pre-owned car sales, multi-brand auto service, battery replacements and vehicle insurance.',
    longDescription:
      "DD's Automobiles offers certified pre-owned car sales with 100-point inspection, complete auto detailing, multi-brand mechanical service, battery sales and cashless insurance claim assistance in Nashik.",
    vision: 'Hassle-free, transparent car ownership and maintenance experience.',
    mission: 'Provide quality checked vehicles, honest repairs and fair pricing.',
    category: 'Lifestyle',
    accent: '#EF4444',
    accentSoft: 'rgba(239,68,68,0.14)',
    cta: 'Book Car Service',
    ctaTarget: 'contact',
    stats: [
      { value: 800, suffix: '+', label: 'Cars Maintained' },
      { value: 150, suffix: '+', label: 'Certified Cars Sold' },
      { value: 100, suffix: '%', label: 'Inspection Checked' },
    ],
    offerings: [
      { title: 'Full Periodic Car Service', desc: 'Engine oil change, filter replacement & 40-point check.', price: 'From ₹2,999' },
      { title: 'Certified Used Car Sales', desc: '1-year warranty, non-accidental guarantee & RC transfer.', price: 'Variable' },
      { title: 'Foam Wash & Interior Detailing', desc: 'Deep interior vacuum, seat shampooing & ceramic wax.', price: '₹1,499' },
      { title: 'Battery Replacement & Jumpstart', desc: 'Exide / Amaron batteries with door-step fitting.', price: 'Best Price' },
    ],
    testimonialVenture: 'Automobiles',
  },
  {
    slug: 'properties',
    name: "DD's Properties",
    shortName: 'Properties',
    monogram: "DD's Properties",
    logo: assetUrl('/images/logos/dds_properties.jpg'),
    tagline: 'Buy • Sell • Rent • Advisory',
    description: 'Property brokerage, valuation, legal documentation and commercial leasing services.',
    longDescription:
      "DD's Properties is a professional real estate advisory firm handling residential buy/sell transactions, commercial office leasing, land plot deals and legal title verification in Nashik and surrounding regions.",
    vision: 'Transparent, zero-fraud real estate transactions for every property buyer.',
    mission: 'Provide unbiased market advice, complete legal checks and end-to-end deal execution.',
    category: 'Real Estate',
    accent: '#8B5CF6',
    accentSoft: 'rgba(139,92,246,0.14)',
    cta: 'Consult Property Expert',
    ctaTarget: 'contact',
    stats: [
      { value: 300, suffix: '+', label: 'Deals Closed' },
      { value: 50, suffix: '+', label: 'Cr Transaction Vol' },
      { value: 100, suffix: '%', label: 'Legal Verified' },
    ],
    offerings: [
      { title: 'Residential Buy/Sell Advisory', desc: 'Flats, row houses and bungalows across Nashik prime areas.', price: '1-2% Brokerage' },
      { title: 'Commercial Space Leasing', desc: 'Showrooms, office spaces and IT floors.', price: '1 Month Rent' },
      { title: 'Property Legal & Title Check', desc: 'Search report, 30-year index II verification by lawyer.', price: '₹4,999' },
      { title: 'Property Valuation Report', desc: 'Government-approved valuer certificates for bank loans.', price: '₹3,500' },
    ],
    testimonialVenture: 'Properties',
  },
  {
    slug: 'agro',
    name: "DD's Agro Solutions",
    shortName: 'Agro',
    monogram: "DD's Agro Solutions",
    logo: assetUrl('/images/logos/dds_agro_solutions.jpg'),
    tagline: 'Growing With Farmers',
    description: 'Farm inputs, agri-consulting and farm-to-market linkages for rural Maharashtra.',
    longDescription:
      "DD's Agro Solutions supports farmers with quality inputs, soil testing, crop advisory and direct market linkages — closing the loop from farm to CarePlus products.",
    vision: 'Prosperous farms, premium produce, proud farmers.',
    mission: 'Science-backed farming support with fair market access.',
    category: 'Agriculture',
    accent: '#84CC16',
    accentSoft: 'rgba(132,204,22,0.12)',
    cta: 'Talk to Agro Team',
    ctaTarget: 'contact',
    stats: [
      { value: 500, suffix: '+', label: 'Farmers Supported' },
      { value: 2000, suffix: '+', label: 'Acres Advised' },
      { value: 20, suffix: '+', label: 'Crop Programs' },
    ],
    offerings: [
      { title: 'Seeds & Inputs', desc: 'Certified seeds, organic fertiliser and tools.', price: 'Retail' },
      { title: 'Soil Testing & Advisory', desc: 'Lab testing with crop-specific plans.', price: '₹499/test' },
      { title: 'Farm-to-Market', desc: 'Direct procurement for CarePlus & Enterprises.', price: 'Partnership' },
      { title: 'Drip & Irrigation', desc: 'Subsidy-linked micro-irrigation setup.', price: 'Custom' },
    ],
    testimonialVenture: 'Agro',
  },
];

export const ventureCategories: ('All' | VentureCategory)[] = [
  'All', 'Finance', 'Education', 'Technology', 'Agriculture', 'Lifestyle', 'Real Estate', 'Media', 'Food',
];

export const getVenture = (slug: string) => ventures.find((v) => v.slug === slug);
