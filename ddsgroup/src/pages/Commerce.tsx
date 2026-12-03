import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, CreditCard, MapPin, ShoppingBag, Truck } from 'lucide-react';
import { formatINR } from '@/data/products';
import { Reveal, SectionHeading } from '@/components/ui-primitives';
import { useStore } from '@/store/StoreContext';

/** /cart — full cart page. */
export function CartPage() {
  const { cartLines, cartTotal, setQty, removeFromCart, navigate } = useStore();
  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="Your Selection" title="Shopping Cart" />
        {cartLines.length === 0 ? (
          <Reveal className="text-center">
            <ShoppingBag size={56} className="mx-auto mb-5 text-white/20" />
            <p className="text-white/60">Your cart is empty.</p>
            <button onClick={() => navigate({ name: 'shop' })} className="mt-6 rounded-full bg-[#F5A623] px-8 py-3 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50]">
              Browse Products
            </button>
          </Reveal>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <ul className="space-y-4">
              <AnimatePresence initial={false}>
                {cartLines.map((line) => (
                  <motion.li
                    key={line.productId} layout
                    exit={{ opacity: 0, x: 60 }}
                    className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl text-3xl" style={{ background: line.product.hue }}>
                      {line.product.emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-white">{line.product.name}</p>
                      <p className="text-sm text-[#F5A623]">{formatINR(line.product.price)}</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-white/15 px-2 py-1.5">
                      <button onClick={() => setQty(line.productId, line.qty - 1)} className="px-1 text-white/70 hover:text-[#F5A623]">−</button>
                      <span className="w-5 text-center text-sm text-white">{line.qty}</span>
                      <button onClick={() => setQty(line.productId, line.qty + 1)} className="px-1 text-white/70 hover:text-[#F5A623]">+</button>
                    </div>
                    <button onClick={() => removeFromCart(line.productId)} className="text-white/40 hover:text-red-400">✕</button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="h-fit rounded-2xl border border-white/10 bg-white/[0.04] p-6 lg:sticky lg:top-28">
              <p className="font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Order Summary</p>
              <div className="mt-4 space-y-2 text-sm text-white/60">
                <div className="flex justify-between"><span>Subtotal</span><span className="text-white">{formatINR(cartTotal)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span className="text-white">{cartTotal >= 500 ? 'Free' : formatINR(49)}</span></div>
              </div>
              <div className="mt-4 flex justify-between border-t border-white/10 pt-4">
                <span className="font-semibold text-white">Total</span>
                <span className="font-display text-xl font-bold text-[#F5A623]">{formatINR(cartTotal + (cartTotal >= 500 ? 0 : 49))}</span>
              </div>
              <button onClick={() => navigate({ name: 'checkout' })} className="mt-5 w-full rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/** /checkout — 3-step mock checkout flow. */
export function Checkout() {
  const { cartLines, cartTotal, clearCart, navigate } = useStore();
  const [step, setStep] = useState(0);
  const [payMethod, setPayMethod] = useState('upi');
  const shipping = cartTotal >= 500 ? 0 : 49;
  const total = cartTotal + shipping;

  const steps = [
    { icon: MapPin, label: 'Shipping' },
    { icon: Truck, label: 'Delivery' },
    { icon: CreditCard, label: 'Payment' },
  ];

  const placeOrder = () => {
    const orderId = 'DD' + Math.random().toString(36).slice(2, 8).toUpperCase();
    clearCart();
    navigate({ name: 'order-confirmation', orderId });
  };

  if (cartLines.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b2d50] px-4 text-center">
        <ShoppingBag size={56} className="mb-5 text-white/20" />
        <p className="text-white/60">Nothing to check out yet.</p>
        <button onClick={() => navigate({ name: 'shop' })} className="mt-6 rounded-full bg-[#F5A623] px-8 py-3 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50]">Browse Products</button>
      </div>
    );
  }

  const inputCls = 'w-full rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-white placeholder-white/35 outline-none transition-all focus:border-[#F5A623] focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]';

  return (
    <div className="min-h-screen bg-[#0b2d50] pb-24 pt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="Almost There" title="Secure Checkout" />

        {/* stepper */}
        <div className="mx-auto mb-12 flex max-w-lg items-center">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const done = i < step, active = i === step;
            return (
              <div key={s.label} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-2">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 ${
                    done ? 'border-[#10B981] bg-[#10B981]/15 text-[#10B981]' : active ? 'border-[#F5A623] bg-[#F5A623]/15 text-[#F5A623] shadow-[0_0_18px_rgba(245,166,35,0.35)]' : 'border-white/15 text-white/35'
                  }`}>
                    {done ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                  </div>
                  <span className={`text-[10px] font-semibold uppercase tracking-wider ${active ? 'text-[#F5A623]' : 'text-white/40'}`}>{s.label}</span>
                </div>
                {i < steps.length - 1 && <div className={`mx-2 mb-6 h-px flex-1 transition-colors duration-500 ${done ? 'bg-[#10B981]' : 'bg-white/15'}`} />}
              </div>
            );
          })}
        </div>

        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }}>
              {step === 0 && (
                <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input placeholder="Full Name" className={inputCls} />
                    <input placeholder="Phone Number" className={inputCls} />
                  </div>
                  <input placeholder="Email Address" type="email" className={inputCls} />
                  <input placeholder="Address (House No, Street, Area)" className={inputCls} />
                  <div className="grid gap-4 sm:grid-cols-3">
                    <input placeholder="City" className={inputCls} />
                    <input placeholder="State" className={inputCls} />
                    <input placeholder="PIN Code" className={inputCls} />
                  </div>
                  <button onClick={() => setStep(1)} className="w-full rounded-full bg-[#F5A623] py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]">
                    Continue to Delivery
                  </button>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                  {[
                    { id: 'std', name: 'Standard Delivery', time: '5–7 days', cost: shipping === 0 ? 'Free' : formatINR(49) },
                    { id: 'exp', name: 'Express Delivery', time: '2–3 days', cost: formatINR(99) },
                  ].map((o) => (
                    <label key={o.id} className="flex cursor-pointer items-center justify-between rounded-2xl border border-white/15 p-5 transition-all has-[:checked]:border-[#F5A623] has-[:checked]:bg-[#F5A623]/[0.07]">
                      <div className="flex items-center gap-4">
                        <input type="radio" name="delivery" defaultChecked={o.id === 'std'} className="accent-[#F5A623]" />
                        <div>
                          <p className="font-semibold text-white">{o.name}</p>
                          <p className="text-xs text-white/45">{o.time}</p>
                        </div>
                      </div>
                      <span className="font-semibold text-[#F5A623]">{o.cost}</span>
                    </label>
                  ))}
                  <div className="flex gap-3">
                    <button onClick={() => setStep(0)} className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm text-white/70"><ArrowLeft size={15} /> Back</button>
                    <button onClick={() => setStep(2)} className="flex-1 rounded-full bg-[#F5A623] py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]">
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-8">
                  {[
                    { id: 'upi', name: 'UPI', detail: 'Google Pay, PhonePe, Paytm' },
                    { id: 'card', name: 'Credit / Debit Card', detail: 'Visa, Mastercard, RuPay' },
                    { id: 'netbanking', name: 'Net Banking', detail: 'All major Indian banks' },
                    { id: 'cod', name: 'Cash on Delivery', detail: total < 5000 ? 'Available for this order' : 'Not available above ₹5,000' },
                  ].map((m) => {
                    const disabled = m.id === 'cod' && total >= 5000;
                    return (
                      <label key={m.id} className={`flex items-center gap-4 rounded-2xl border p-5 transition-all ${disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'} ${payMethod === m.id ? 'border-[#F5A623] bg-[#F5A623]/[0.07]' : 'border-white/15'}`}>
                        <input type="radio" name="pay" disabled={disabled} checked={payMethod === m.id} onChange={() => setPayMethod(m.id)} className="accent-[#F5A623]" />
                        <div>
                          <p className="font-semibold text-white">{m.name}</p>
                          <p className="text-xs text-white/45">{m.detail}</p>
                        </div>
                      </label>
                    );
                  })}
                  <div className="flex gap-3">
                    <button onClick={() => setStep(1)} className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm text-white/70"><ArrowLeft size={15} /> Back</button>
                    <button onClick={placeOrder} className="flex-1 rounded-full bg-gradient-to-r from-[#F5A623] to-[#d98e12] py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_28px_rgba(245,166,35,0.5)]">
                      Place Order — {formatINR(total)}
                    </button>
                  </div>
                  <p className="text-center text-xs text-white/35">🔒 Mock checkout — Razorpay integration arrives with the backend.</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="h-fit rounded-2xl border border-white/10 bg-white/[0.04] p-6 lg:sticky lg:top-28">
            <p className="font-accent text-xs font-semibold uppercase tracking-[0.25em] text-[#F5A623]">Your Order</p>
            <ul className="mt-4 space-y-3">
              {cartLines.map((l) => (
                <li key={l.productId} className="flex items-center gap-3 text-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg text-lg" style={{ background: l.product.hue }}>{l.product.emoji}</span>
                  <span className="min-w-0 flex-1 truncate text-white/70">{l.product.name} × {l.qty}</span>
                  <span className="text-white">{formatINR(l.product.price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm text-white/60">
              <div className="flex justify-between"><span>Subtotal</span><span className="text-white">{formatINR(cartTotal)}</span></div>
              <div className="flex justify-between"><span>Shipping</span><span className="text-white">{shipping === 0 ? 'Free' : formatINR(shipping)}</span></div>
              <div className="flex justify-between border-t border-white/10 pt-3 text-base font-semibold text-white">
                <span>Total</span><span className="font-display text-[#F5A623]">{formatINR(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** /order-confirmation — animated success page. */
export function OrderConfirmation({ orderId }: { orderId: string }) {
  const { navigate } = useStore();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b2d50] px-4 pt-24 text-center">
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: [0, 1.25, 1] }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#10B981] bg-[#10B981]/15 shadow-[0_0_50px_rgba(16,185,129,0.4)]"
      >
        <CheckCircle2 size={44} className="text-[#10B981]" />
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-8 font-display text-4xl font-extrabold text-white">
        Order Confirmed!
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-4 max-w-md text-white/60">
        Thank you for shopping with the DD family. Your order <span className="font-semibold text-[#F5A623]">#{orderId}</span> is confirmed —
        a confirmation email and SMS are on the way. Estimated delivery: 5–7 days.
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-9 flex flex-wrap justify-center gap-4">
        <button onClick={() => navigate({ name: 'shop' })} className="rounded-full bg-[#F5A623] px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-[#0b2d50] transition-all hover:shadow-[0_0_24px_rgba(245,166,35,0.5)]">
          Continue Shopping
        </button>
        <button onClick={() => navigate({ name: 'home' })} className="rounded-full border border-white/25 px-8 py-3.5 font-accent text-sm font-bold uppercase tracking-wider text-white transition-all hover:border-[#F5A623] hover:text-[#F5A623]">
          Track Order
        </button>
      </motion.div>
    </div>
  );
}
