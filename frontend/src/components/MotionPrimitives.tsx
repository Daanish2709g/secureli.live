import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring } from 'motion/react';
import { BrandMark } from './BrandMark';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-steel via-platinum to-steel dark:from-slate-500 dark:via-white dark:to-slate-400 pointer-events-none"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 22, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = '',
  stagger = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.55, ease: EASE_OUT_EXPO },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Metallic platinum spotlight card with mouse-tracking radial sheen and spring lift.
 */
export function SpotlightCard({
  children,
  className = '',
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(226, 232, 240, 0.12), transparent 68%)`;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`group relative overflow-hidden rounded-[14px] bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border metallic-surface ${className}`}
    >
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/**
 * Animated platinum scanner sweep beam across cards/tables.
 */
export function ScannerBeam() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ x: '-40%' }}
      animate={{ x: '240%' }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.8 }}
      className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/8 to-transparent skew-x-[-18deg]"
    />
  );
}

/**
 * Cinematic animated 3D silver hexagonal S hero centerpiece with orbiting telemetry rings.
 */
export function HeroHexShowcase() {
  const badges = [
    { label: '01 · READ', pos: 'top-4 left-2 sm:left-4', delay: 0 },
    { label: '02 · UNDERSTAND', pos: 'top-8 right-0 sm:right-2', delay: 0.7 },
    { label: '03 · TRACK', pos: 'bottom-10 left-0 sm:left-2', delay: 1.4 },
    { label: '04 · PROTECT', pos: 'bottom-4 right-2 sm:right-4', delay: 2.1 },
  ];

  return (
    <div className="relative flex items-center justify-center w-full max-w-[420px] h-[340px] sm:h-[380px] mx-auto select-none">
      {/* Ambient silver aura */}
      <motion.div
        animate={{ scale: [1, 1.09, 1], opacity: [0.32, 0.52, 0.32] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-64 h-64 rounded-full bg-gradient-to-tr from-slate-500/20 via-slate-200/25 to-white/15 blur-3xl pointer-events-none"
      />

      {/* Outer dashed orbital ring */}
      <motion.svg
        viewBox="0 0 360 360"
        className="absolute w-[320px] h-[320px] sm:w-[360px] sm:h-[360px] pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 52, repeat: Infinity, ease: 'linear' }}
      >
        <circle
          cx="180"
          cy="180"
          r="164"
          fill="none"
          stroke="currentColor"
          className="text-light-border dark:text-slate-700/70"
          strokeWidth="1"
          strokeDasharray="4 10"
        />
        <circle cx="180" cy="16" r="3.5" className="fill-light-primary dark:fill-white" />
      </motion.svg>

      {/* Counter-rotating hexagonal radar ring */}
      <motion.svg
        viewBox="0 0 300 300"
        className="absolute w-[250px] h-[250px] sm:w-[280px] sm:h-[280px] pointer-events-none"
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
      >
        <polygon
          points="150,18 264,84 264,216 150,282 36,216 36,84"
          fill="none"
          stroke="currentColor"
          className="text-light-primary/25 dark:text-slate-300/25"
          strokeWidth="1.2"
          strokeDasharray="16 8"
        />
      </motion.svg>

      {/* Center 3D Metallic Hexagonal S Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
        whileHover={{ scale: 1.06, rotateY: 8 }}
        className="relative z-10 p-6 rounded-3xl bg-dark-background/85 dark:bg-black/80 border border-white/15 shadow-2xl backdrop-blur-md"
      >
        <BrandMark size={136} animated />
        {/* Sweeping metallic highlight */}
        <motion.div
          aria-hidden="true"
          animate={{ x: ['-130%', '210%'] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2.2 }}
          className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/18 to-transparent skew-x-[-20deg] rounded-3xl"
        />
      </motion.div>

      {/* Floating pipeline stage nodes */}
      {badges.map((b) => (
        <motion.div
          key={b.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: [0, -5, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: b.delay * 0.2 },
            y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: b.delay },
          }}
          className={`absolute ${b.pos} z-20 px-3 py-1.5 rounded-full bg-light-surface/90 dark:bg-dark-surface/90 border border-light-border dark:border-white/15 backdrop-blur-md shadow-lg font-mono text-mono-sm text-light-on-surface dark:text-platinum whitespace-nowrap`}
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2 align-middle animate-pulse" />
          {b.label}
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Live telemetry scrolling marquee strip.
 */
export function TelemetryMarquee() {
  const items = [
    'READ · AWS S3 IAM Read-Only Verified',
    'UNDERSTAND · 98.7% Credential Precision',
    'TRACK · SimHash Lineage Graph Active',
    'PROTECT · 1-Click Link Revocation Ready',
    'PROMPT-INJECTION SHIELD · Active on Untrusted Files',
    'MULTI-TENANT RLS · Per-Tenant KMS Enforced',
    'AUDIT LOG · Cryptographic Append-Only Trail',
  ];

  const loop = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-light-border dark:border-dark-border bg-light-surface/70 dark:bg-dark-surface/70 py-3">
      <div className="flex w-max ticker-track gap-8 items-center">
        {loop.map((text, idx) => (
          <div
            key={`${text}-${idx}`}
            className="flex items-center gap-3 font-mono text-mono-sm text-light-muted dark:text-dark-muted whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-light-primary dark:bg-platinum" />
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
