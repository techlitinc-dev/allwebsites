import { motion } from 'framer-motion';
import { assetUrl } from '@/lib/utils';

/** Circular rotating text seal — "DD GROUP • EST. 2018 • NASHIK •" around a monogram. */
export default function RotatingBadge({ size = 132, text = "D.D. DHONGADEpatil GROUP • NASHIK • EST. 2018 • " }: { size?: number; text?: string }) {
  const id = 'badge-circle-path';
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <motion.svg
        viewBox="0 0 100 100" width={size} height={size}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
      >
        <defs>
          <path id={id} d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
        </defs>
        <text fill="#F5A623" fontSize="7.6" letterSpacing="1.6" fontFamily="'Montserrat', sans-serif" fontWeight="600">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </motion.svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-[#F5A623]/60 bg-white p-0.5 shadow-lg">
          <img src={assetUrl('/images/logos/main_group_logo.jpg')} alt="D.D. DHONGADEpatil Group" className="h-full w-full rounded-full object-contain" />
        </div>
      </div>
    </div>
  );
}
