import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { formatINR, getProduct, products } from '@/data/products';
import ProductCard, { ProductVisual } from '@/components/ProductCard';
import { Reveal, SectionHeading } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';

/** /product/:slug — individual product page. */
export default function ProductPage({ slug }: { slug: string }) {
  const { navigate, addToCart, wishlist, toggleWishlist, setCartOpen } = useStore();
  const [qty, setQty] = useState(1);
  const product = getProduct(slug);
  if (!product) return null;

  const wished = wishlist.includes(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <button onClick={() => navigate({ name: 'shop' })} className="mb-8 flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-[#F5A623]">
          <ArrowLeft size={16} /> Back to Shop
        </button>

        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="group relative overflow-hidden rounded-3xl border border-white/10">
              <ProductVisual product={product} className="h-[420px] w-full [&>span]:text-9xl" />
              {product.badge && (
                <span className="absolute left-4 top-4 rounded-full bg-[#F5A623] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0b2d50]">{product.badge}</span>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/40">{product.category}</p>
            <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl">{product.name}</h1>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} className={i < Math.round(product.rating) ? 'fill-[#F5A623] text-[#F5A623]' : 'text-white/20'} />
                ))}
              </div>
              <span className="text-white/60">{product.rating} · {product.reviews.toLocaleString('en-IN')} reviews</span>
            </div>
            <p className="mt-5 leading-relaxed text-white/65">{product.description}</p>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-4xl font-extrabold text-[#F5A623]">{formatINR(product.price)}</span>
              {product.compareAt && (
                <>
                  <span className="text-lg text-white/35 line-through">{formatINR(product.compareAt)}</span>
                  <span className="rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#10B981]">
                    Save {Math.round((1 - product.price / product.compareAt) * 100)}%
                  </span>
                </>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3 rounded-full border border-white/15 px-3 py-2">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-white/70 hover:text-[#F5A623]"><Minus size={16} /></button>
                <span className="w-7 text-center font-semibold text-white">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="text-white/70 hover:text-[#F5A623]"><Plus size={16} /></button>
              </div>
              <button
                onClick={() => { addToCart(product.id, qty); setCartOpen(true); }}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.5)] sm:flex-none"
              >
                <ShoppingBag size={16} /> Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`rounded-full border p-3.5 transition-all ${wished ? 'border-[#F5A623] bg-[#F5A623]/10' : 'border-white/15 hover:border-[#F5A623]/60'}`}
                aria-label="Wishlist"
              >
                <Heart size={18} className={wished ? 'fill-[#F5A623] text-[#F5A623]' : 'text-white/70'} />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 text-sm text-white/60">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-4"><Truck size={17} className="text-[#F5A623]" /> Free shipping over ₹500</div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-4"><ShieldCheck size={17} className="text-[#F5A623]" /> Secure Razorpay checkout</div>
            </div>
            <p className="mt-4 text-xs text-white/40">{product.stock < 50 ? `Only ${product.stock} left in stock — order soon.` : 'In stock and ready to ship.'}</p>
          </motion.div>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <SectionHeading eyebrow="You May Also Like" title="Related Products" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        )}
        <Reveal className="mt-16 text-center">
          <button onClick={() => navigate({ name: 'shop' })} className="text-sm text-white/50 underline-offset-4 hover:text-[#F5A623] hover:underline">
            Continue shopping →
          </button>
        </Reveal>
      </div>
    </div>
  );
}
