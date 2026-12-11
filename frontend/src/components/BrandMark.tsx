import { motion } from 'motion/react';

interface BrandMarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

export function BrandMark({
  size = 28,
  className = '',
  animated = false,
}: BrandMarkProps) {
  const logo = (
    <img
      src="/secureli-logo.jpg"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={`shrink-0 object-contain ${className}`}
    />
  );

  if (!animated) return logo;

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {logo}
    </motion.div>
  );
}
