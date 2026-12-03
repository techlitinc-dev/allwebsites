import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '@/store/StoreContext';
import { formatINR } from '@/data/products';

/** Slide-out cart drawer with quantity controls. */
export default function CartDrawer() {
  const { cartOpen, setCartOpen, cartLines, cartTotal, setQty, removeFromCart, navigate } = useStore();
  const freeShipAt = 500;

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#0b2d50]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold text-white">
                <ShoppingBag size={20} className="text-[#F5A623]" /> Your Cart
              </h3>
              <button onClick={() => setCartOpen(false)} className="rounded-full p-2 text-white/70 hover:text-white"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartLines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag size={48} className="mb-4 text-white/20" />
                  <p className="text-white/60">Your cart is empty.</p>
                  <button
                    onClick={() => navigate({ name: 'shop' })}
                    className="mt-5 rounded-full bg-[#F5A623] px-6 py-2.5 font-accent text-sm font-semibold text-[#0b2d50] transition-all hover:shadow-[0_0_20px_rgba(245,166,35,0.5)]"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {cartLines.map((line) => (
                      <motion.li
                        key={line.productId}
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 60, height: 0, marginBottom: 0 }}
                        className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-3"
                      >
                        <div
                          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-2xl"
                          style={{ background: line.product.hue }}
                        >
                          {line.product.emoji}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-white">{line.product.name}</p>
                          <p className="text-sm text-[#F5A623]">{formatINR(line.product.price)}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="flex items-center gap-2 rounded-full border border-white/15 px-2 py-1">
                              <button onClick={() => setQty(line.productId, line.qty - 1)} className="text-white/70 hover:text-[#F5A623]"><Minus size={13} /></button>
                              <span className="w-5 text-center text-sm text-white">{line.qty}</span>
                              <button onClick={() => setQty(line.productId, line.qty + 1)} className="text-white/70 hover:text-[#F5A623]"><Plus size={13} /></button>
                            </div>
                            <button onClick={() => removeFromCart(line.productId)} className="text-white/40 transition-colors hover:text-red-400">
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {cartLines.length > 0 && (
              <div className="border-t border-white/10 px-6 py-5">
                {cartTotal < freeShipAt && (
                  <p className="mb-3 text-xs text-white/55">
                    Add <span className="font-semibold text-[#F5A623]">{formatINR(freeShipAt - cartTotal)}</span> more for free shipping
                  </p>
                )}
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-white/60">Subtotal</span>
                  <span className="font-display text-xl font-bold text-white">{formatINR(cartTotal)}</span>
                </div>
                <button
                  onClick={() => navigate({ name: 'checkout' })}
                  className="w-full rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.5)]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
