import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Sparkles, BookOpen, ShoppingBag, Award, Leaf } from 'lucide-react';
import { products, type Product } from '@/data/products';
import { courses, type Course } from '@/data/courses';
import ProductCard from '@/components/ProductCard';
import CourseCard from '@/components/CourseCard';
import { Reveal, SectionHeading } from '@/components/ui-primitives';

type TabKey = 'all' | 'courses' | 'books' | 'organic' | 'digital' | 'merchandise';

interface TabItem {
  id: TabKey;
  label: string;
  icon: typeof ShoppingBag;
  count: number;
}

interface ItemCourse {
  type: 'course';
  id: string;
  data: Course;
}

interface ItemProduct {
  type: 'product';
  id: string;
  data: Product;
}

type UnifiedItem = ItemCourse | ItemProduct;

export default function Products({ initialTab }: { initialTab?: string }) {
  const [activeTab, setActiveTab] = useState<TabKey>(() => {
    if (!initialTab) return 'all';
    if (['all', 'courses', 'books', 'organic', 'digital', 'merchandise'].includes(initialTab)) {
      return initialTab as TabKey;
    }
    if (initialTab === 'shop') return 'all';
    return 'all';
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [courseLevel, setCourseLevel] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  const tabs: TabItem[] = useMemo(() => {
    return [
      { id: 'all', label: 'All Offerings', icon: Sparkles, count: products.length + courses.length },
      { id: 'courses', label: 'Academy Courses', icon: BookOpen, count: courses.length },
      { id: 'books', label: 'Books & eBooks', icon: Award, count: products.filter(p => p.category === 'books').length },
      { id: 'organic', label: 'Organic & Health', icon: Leaf, count: products.filter(p => p.category === 'organic').length },
      { id: 'digital', label: 'Digital Tools', icon: ShoppingBag, count: products.filter(p => p.category === 'digital').length },
      { id: 'merchandise', label: 'Merchandise', icon: ShoppingBag, count: products.filter(p => p.category === 'merchandise').length },
    ];
  }, []);

  const unifiedList = useMemo<UnifiedItem[]>(() => {
    const list: UnifiedItem[] = [];

    // Filter courses
    if (activeTab === 'all' || activeTab === 'courses') {
      const filteredCourses = courses.filter((c) => {
        if (courseLevel !== 'All' && c.level !== courseLevel) return false;
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          return c.title.toLowerCase().includes(q) || c.short.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
        }
        return true;
      });
      filteredCourses.forEach((c) => list.push({ type: 'course', id: `course-${c.slug}`, data: c }));
    }

    // Filter products
    const filteredProducts = products.filter((p) => {
      if (activeTab !== 'all' && p.category !== activeTab) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(q) || p.short.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      }
      return true;
    });
    filteredProducts.forEach((p) => list.push({ type: 'product', id: `prod-${p.id}`, data: p }));

    return list;
  }, [activeTab, courseLevel, searchQuery]);

  return (
    <div className="relative min-h-screen bg-[#0b2d50] pb-28 pt-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[450px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5A623]/5 via-transparent to-[#0b2d50]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="The DD Ecosystem" title="Products & Academy Courses" />

        <Reveal className="mb-8 text-center">
          <p className="mx-auto max-w-2xl text-[#E2E8F0]/70">
            Explore bestselling books, organic wellness products, trading courses, and exclusive digital tools curated by Dr. D.D. DHONGADEpatil.
          </p>
        </Reveal>

        {/* Search Bar */}
        <Reveal className="mb-10 mx-auto max-w-xl">
          <div className="relative flex items-center">
            <Search className="absolute left-4 h-5 w-5 text-white/40" />
            <input
              type="text"
              placeholder="Search products, books, courses & tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-white/15 bg-white/[0.05] py-3.5 pl-12 pr-4 text-sm text-white placeholder-white/40 backdrop-blur-md outline-none transition-all duration-300 focus:border-[#F5A623] focus:bg-white/[0.08] focus:shadow-[0_0_20px_rgba(245,166,35,0.25)]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 text-xs font-semibold text-white/50 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </Reveal>

        {/* Category Navigation Tabs */}
        <Reveal className="mb-8 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`group flex items-center gap-2 rounded-full border px-5 py-2.5 font-accent text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? 'border-[#F5A623] bg-[#F5A623] text-[#0b2d50] shadow-[0_0_20px_rgba(245,166,35,0.4)]'
                    : 'border-white/15 bg-white/[0.03] text-white/70 hover:border-[#F5A623]/60 hover:bg-white/[0.06] hover:text-[#F5A623]'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-[#0b2d50]' : 'text-white/60 group-hover:text-[#F5A623]'} />
                <span>{tab.label}</span>
                <span
                  className={`ml-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isActive ? 'bg-[#0b2d50]/20 text-[#0b2d50]' : 'bg-white/10 text-white/60'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* Secondary Level Filter for Courses */}
        {activeTab === 'courses' && (
          <Reveal className="mb-10 flex flex-wrap justify-center gap-2 border-t border-white/10 pt-6">
            <span className="self-center text-xs uppercase tracking-wider text-white/40 mr-2 font-semibold">Difficulty:</span>
            {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((level) => (
              <button
                key={level}
                onClick={() => setCourseLevel(level)}
                className={`rounded-full px-4 py-1.5 font-accent text-[11px] font-bold uppercase tracking-wider transition-all ${
                  courseLevel === level
                    ? 'bg-[#F5A623]/20 text-[#F5A623] border border-[#F5A623]'
                    : 'bg-white/5 text-white/60 border border-transparent hover:text-white'
                }`}
              >
                {level}
              </button>
            ))}
          </Reveal>
        )}

        {/* Items Grid */}
        {unifiedList.length > 0 ? (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {unifiedList.map((item, index) => {
              if (item.type === 'course') {
                return <CourseCard key={item.id} course={item.data} index={index} />;
              }
              return <ProductCard key={item.id} product={item.data} index={index} />;
            })}
          </motion.div>
        ) : (
          <div className="my-16 rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center backdrop-blur-sm">
            <p className="font-display text-xl font-bold text-white mb-2">No matching products or courses found</p>
            <p className="text-sm text-white/50 mb-6">Try searching with a different term or select another category tab.</p>
            <button
              onClick={() => { setActiveTab('all'); setSearchQuery(''); setCourseLevel('All'); }}
              className="rounded-full bg-[#F5A623] px-6 py-2.5 font-accent text-xs font-bold uppercase tracking-wider text-[#0b2d50] hover:shadow-[0_0_20px_rgba(245,166,35,0.4)]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
