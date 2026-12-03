import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import RotatingBadge from './RotatingBadge';

/** Initial load: animated logo reveal with progress bar (~2.2s). */
export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const dur = 1900;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setProgress(Math.round(p * 100));
      if (p < 1) requestAnimationFrame(tick);
      else { setHide(true); setTimeout(onDone, 550); }
    };
    requestAnimationFrame(tick);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!hide && (
        <motion.div
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#00182e]"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <RotatingBadge size={150} />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 font-display text-lg font-bold tracking-[0.42em] text-white"
          >
            D.D. DHONGADE<span className="text-shimmer">patil</span>
          </motion.p>
          <div className="mt-6 h-px w-48 overflow-hidden rounded bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#af915f] to-[#F5A623]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 font-accent text-[10px] uppercase tracking-[0.3em] text-white/40">{progress}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
