export interface Lesson { title: string; type: 'video' | 'pdf' | 'quiz' | 'live'; duration: number; preview?: boolean }
export interface Module { title: string; lessons: Lesson[] }
export interface Course {
  slug: string; title: string; category: string; level: 'Beginner' | 'Intermediate' | 'Advanced';
  price: number; compareAt?: number; duration: string; lessonsCount: number;
  rating: number; students: number; language: string[]; emoji: string; hue: string;
  short: string; description: string; outcomes: string[]; curriculum: Module[]; featured?: boolean;
}

export const courses: Course[] = [
  {
    slug: 'stock-market-mastery', title: 'Stock Market Mastery Program', category: 'Stock Market',
    level: 'Beginner', price: 9999, compareAt: 14999, duration: '8 weeks', lessonsCount: 62,
    rating: 4.9, students: 4200, language: ['Hindi', 'Marathi', 'English'], emoji: '📈',
    hue: 'linear-gradient(135deg,#0e3763,#F5A623)',
    short: 'The complete A-to-Z system: from opening a demat account to placing your first confident trades.',
    description: 'Dr. D.D. DHONGADEpatil\'s flagship program — the exact framework taught to 10,000+ students. Markets, order types, chart reading, risk rules and live trading practice, in the language you think in.',
    outcomes: ['Open and operate a demat & trading account', 'Read candlestick charts with confidence', 'Build a personal risk-management rulebook', 'Execute and review your first 20 trades', 'Avoid the 7 beginner mistakes that blow accounts'],
    curriculum: [
      { title: 'Markets, Demat & First Steps', lessons: [
        { title: 'Welcome & How to Use This Course', type: 'video', duration: 8, preview: true },
        { title: 'What is the Stock Market, Really?', type: 'video', duration: 18, preview: true },
        { title: 'Demat, Trading Account & Brokers', type: 'video', duration: 22 },
        { title: 'Order Types Explained', type: 'video', duration: 16 },
        { title: 'Module Quiz', type: 'quiz', duration: 10 },
      ]},
      { title: 'Reading Charts Like a Trader', lessons: [
        { title: 'Candlesticks & Price Action Basics', type: 'video', duration: 26 },
        { title: 'Support, Resistance & Trends', type: 'video', duration: 24 },
        { title: 'Volume: The Truth Teller', type: 'video', duration: 19 },
        { title: 'Cheat-sheet PDF', type: 'pdf', duration: 5 },
      ]},
      { title: 'Risk, Position Sizing & Psychology', lessons: [
        { title: 'The 1% Rule', type: 'video', duration: 15 },
        { title: 'Position Sizing Calculator Walkthrough', type: 'video', duration: 17 },
        { title: 'Live Desk Session Recording', type: 'live', duration: 55 },
        { title: 'Module Quiz', type: 'quiz', duration: 10 },
      ]},
    ],
    featured: true,
  },
  {
    slug: 'technical-analysis-pro', title: 'Technical Analysis Pro', category: 'Technical Analysis',
    level: 'Intermediate', price: 4999, compareAt: 7999, duration: '5 weeks', lessonsCount: 40,
    rating: 4.8, students: 2600, language: ['Hindi', 'English'], emoji: '🕯️',
    hue: 'linear-gradient(135deg,#0e3763,#2f62d0)',
    short: 'Indicators, chart patterns and multi-timeframe analysis — the pro trader\'s toolkit.',
    description: 'Go beyond basics: moving averages, RSI, MACD, Fibonacci and classical patterns, all taught on live Indian charts with back-tested rules.',
    outcomes: ['Master 8 core indicators with exact settings', 'Trade 12 classical chart patterns', 'Build a multi-timeframe routine', 'Back-test any strategy on NSE data'],
    curriculum: [
      { title: 'Indicator Mastery', lessons: [
        { title: 'Moving Averages That Matter', type: 'video', duration: 21, preview: true },
        { title: 'RSI & MACD Deep-Dive', type: 'video', duration: 28 },
        { title: 'Fibonacci Retracements', type: 'video', duration: 23 },
      ]},
      { title: 'Classical Patterns', lessons: [
        { title: 'Triangles, Flags & Wedges', type: 'video', duration: 25 },
        { title: 'Head & Shoulders, Double Tops', type: 'video', duration: 22 },
        { title: 'Pattern Quiz', type: 'quiz', duration: 12 },
      ]},
    ],
    featured: true,
  },
  {
    slug: 'risk-management', title: 'Risk & Money Management', category: 'Risk Management',
    level: 'Intermediate', price: 3499, compareAt: 4999, duration: '3 weeks', lessonsCount: 22,
    rating: 4.9, students: 1800, language: ['Hindi', 'Marathi'], emoji: '🛡️',
    hue: 'linear-gradient(135deg,#065f46,#34d399)',
    short: 'The course that saves accounts: position sizing, drawdown control and the 1% rule.',
    description: 'Most traders fail on risk, not entries. This program installs the exact capital-preservation rules used on the ProfitPlus desk.',
    outcomes: ['Never risk more than your plan allows', 'Calculate position size in seconds', 'Survive and recover from drawdowns', 'Set realistic monthly targets'],
    curriculum: [
      { title: 'Capital Preservation', lessons: [
        { title: 'Why Accounts Blow Up', type: 'video', duration: 17, preview: true },
        { title: 'The 1% Rule in Practice', type: 'video', duration: 19 },
        { title: 'Drawdown Recovery Math', type: 'video', duration: 15 },
      ]},
    ],
    featured: true,
  },
  {
    slug: 'trading-psychology', title: 'Trading Psychology & Discipline', category: 'Trading Psychology',
    level: 'Advanced', price: 3999, compareAt: 5999, duration: '4 weeks', lessonsCount: 26,
    rating: 4.8, students: 1500, language: ['English', 'Hindi'], emoji: '🧠',
    hue: 'linear-gradient(135deg,#4c1d95,#a78bfa)',
    short: 'Master fear, greed and FOMO — the inner game that separates winners from the crowd.',
    description: 'A practical psychology program with journaling frameworks, routines and live mindset sessions.',
    outcomes: ['Identify and disarm your emotional triggers', 'Build a pre-market and post-market routine', 'Journal trades for behavioural insight', 'Trade your plan without revenge trading'],
    curriculum: [
      { title: 'The Inner Game', lessons: [
        { title: 'Fear, Greed & FOMO', type: 'video', duration: 20, preview: true },
        { title: 'The Trading Journal Method', type: 'video', duration: 18 },
        { title: 'Live Mindset Session', type: 'live', duration: 60 },
      ]},
    ],
  },
  {
    slug: 'currency-trading', title: 'Currency & Commodity Trading', category: 'Currency Trading',
    level: 'Advanced', price: 7499, compareAt: 9999, duration: '6 weeks', lessonsCount: 34,
    rating: 4.7, students: 900, language: ['Hindi'], emoji: '💱',
    hue: 'linear-gradient(135deg,#78350f,#fbbf24)',
    short: 'USDINR, gold and crude — trade the world\'s biggest markets with Indian rules.',
    description: 'Everything about currency derivatives and MCX commodities: lot sizes, margin math and session-based strategies.',
    outcomes: ['Understand currency pairs & MCX contracts', 'Trade gold and crude with defined risk', 'Navigate RBI/FEMA rules correctly'],
    curriculum: [
      { title: 'Currency Derivatives', lessons: [
        { title: 'USDINR Basics', type: 'video', duration: 22, preview: true },
        { title: 'Margin & Lot Math', type: 'video', duration: 18 },
      ]},
      { title: 'MCX Commodities', lessons: [
        { title: 'Gold Trading Playbook', type: 'video', duration: 26 },
        { title: 'Crude Oil Sessions', type: 'video', duration: 24 },
      ]},
    ],
  },
  {
    slug: 'fundamental-analysis', title: 'Fundamental Analysis for Investors', category: 'Fundamental Analysis',
    level: 'Beginner', price: 4499, compareAt: 6499, duration: '5 weeks', lessonsCount: 30,
    rating: 4.8, students: 2100, language: ['Marathi', 'Hindi', 'English'], emoji: '🏦',
    hue: 'linear-gradient(135deg,#092340,#2f62d0)',
    short: 'Read balance sheets like an owner — pick quality stocks for long-term wealth.',
    description: 'For long-term investors: business quality, valuation ratios, red flags and portfolio construction.',
    outcomes: ['Read P&L, balance sheet & cash flow', 'Value a company with 5 simple ratios', 'Build a 10-stock quality portfolio'],
    curriculum: [
      { title: 'Reading Financial Statements', lessons: [
        { title: 'The Three Statements, Simply', type: 'video', duration: 25, preview: true },
        { title: 'Ratios That Matter', type: 'video', duration: 23 },
      ]},
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
