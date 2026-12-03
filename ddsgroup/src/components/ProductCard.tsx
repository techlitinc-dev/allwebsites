import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { formatINR, type Product } from '@/data/products';
import { useStore } from '@/store/StoreContext';

/** Mock product visual: gradient tile with emoji — replace with real photos later. */
export function ProductVisual({ product, className = '' }: { product: Product; className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`} style={{ background: product.hue }}>
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.4), transparent 50%)' }} />
      <span className="text-6xl drop-shadow-lg transition-transform duration-500 group-hover:scale-110">{product.emoji}</span>
    </div>
  );
}

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { navigate, addToCart, wishlist, toggleWishlist } = useStore();
  const wished = wishlist.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm transition-colors duration-500 hover:border-[#F5A623]/60 hover:bg-white/[0.07]"
    >
      {product.badge && (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-[#F5A623] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0b2d50]">
          {product.badge}
        </span>
      )}
      <button
        onClick={() => toggleWishlist(product.id)}
        className="absolute right-3 top-3 z-10 rounded-full bg-black/30 p-2 backdrop-blur transition-all hover:scale-110"
        aria-label="Wishlist"
      >
        <Heart size={16} className={wished ? 'fill-[#F5A623] text-[#F5A623]' : 'text-white/70'} />
      </button>

      <button onClick={() => navigate({ name: 'product', slug: product.slug })} className="block w-full text-left">
        <ProductVisual product={product} className="h-48 w-full" />
        <div className="p-5">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">{product.category}</p>
          <h3 className="mb-2 font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#F5A623]">{product.name}</h3>
          <div className="mb-3 flex items-center gap-1.5 text-xs text-white/50">
            <Star size={13} className="fill-[#F5A623] text-[#F5A623]" />
            <span className="font-semibold text-white/80">{product.rating}</span>
            <span>({product.reviews.toLocaleString('en-IN')})</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-bold text-[#F5A623]">{formatINR(product.price)}</span>
            {product.compareAt && <span className="text-sm text-white/35 line-through">{formatINR(product.compareAt)}</span>}
          </div>
        </div>
      </button>

      <div className="px-5 pb-5">
        <button
          onClick={() => addToCart(product.id)}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-[#F5A623]/50 py-2.5 font-accent text-xs font-bold uppercase tracking-wider text-[#F5A623] transition-all duration-300 hover:bg-[#F5A623] hover:text-[#0b2d50] hover:shadow-[0_0_20px_rgba(245,166,35,0.4)]"
        >
          <ShoppingBag size={14} /> Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
