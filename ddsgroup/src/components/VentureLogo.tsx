import { motion } from 'framer-motion';

interface Props {
  monogram?: string;
  logo?: string;
  accent: string;
  size?: number;
  animate?: boolean;
  alt?: string;
}

/**
 * Animated venture logo emblem — displays official brand image logos inside an orbital
 * glowing ring. Ensures 100% full visibility, accurate framing, and crisp resolution.
 */
export default function VentureLogo({ monogram, logo, accent, size = 88, animate = true, alt }: Props) {
  // Sizing calculated so the logo badge is prominently sized inside the orbital ring
  const innerSize = Math.round(size * 0.82);

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      {/* Background ambient accent glow */}
      <div
        className="absolute inset-0 rounded-full blur-xl transition-opacity duration-500"
        style={{ background: accent, opacity: 0.32 }}
      />

      {/* Orbital animated border rings */}
      <svg viewBox="0 0 120 120" width={size} height={size} className="absolute inset-0 pointer-events-none z-10">
        <motion.circle
          cx="60" cy="60" r="57" fill="none" stroke={accent} strokeWidth="1.5"
          strokeDasharray="6 9" opacity="0.7"
          style={{ originX: '60px', originY: '60px' }}
          animate={animate ? { rotate: 360 } : undefined}
          transition={{ duration: 24, ease: 'linear', repeat: Infinity }}
        />
        <circle cx="60" cy="60" r="49" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.9" />
        <motion.g
          style={{ originX: '60px', originY: '60px' }}
          animate={animate ? { rotate: -360 } : undefined}
          transition={{ duration: 12, ease: 'linear', repeat: Infinity }}
        >
          <circle cx="60" cy="3" r="3.8" fill={accent} />
        </motion.g>
      </svg>

      {/* Official Brand Graphic Logo Image */}
      {logo ? (
        <div
          className="relative z-20 flex items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-[0_4px_20px_rgba(0,0,0,0.35)] transition-transform duration-300 hover:scale-105 ring-1 ring-black/5"
          style={{ width: innerSize, height: innerSize }}
        >
          <img
            src={logo}
            alt={alt || monogram || 'Venture Brand Logo'}
            className="h-full w-full object-contain"
            loading="eager"
          />
        </div>
      ) : (
        <div
          className="relative z-20 flex items-center justify-center rounded-full border border-white/20 bg-[#00182e] p-2 text-center font-display font-bold text-white shadow-inner"
          style={{ width: innerSize, height: innerSize, fontSize: Math.max(10, Math.round(size * 0.16)) }}
        >
          <span className="line-clamp-2 leading-none text-white drop-shadow-md">
            {monogram}
          </span>
        </div>
      )}
    </div>
  );
}
