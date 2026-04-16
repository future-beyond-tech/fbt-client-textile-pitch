import { useMemo } from 'react';
import { motion } from 'framer-motion';

type Props = {
  seed?: number;
  height?: number;
  lines?: number;
  color?: string;
  className?: string;
  label?: string;
};

// Deterministic pseudo-random so we can regenerate consistently.
const mulberry32 = (a: number) => () => {
  let t = (a += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export default function AnimatedBarcode({
  seed = 42,
  height = 88,
  lines = 48,
  color = '#FAF7F2',
  className = '',
  label,
}: Props) {
  const bars = useMemo(() => {
    const rand = mulberry32(seed);
    const out: { w: number; gap: number }[] = [];
    for (let i = 0; i < lines; i++) {
      const r = rand();
      out.push({
        w: r < 0.15 ? 1 : r < 0.55 ? 2 : r < 0.85 ? 3 : 5,
        gap: rand() < 0.25 ? 3 : 2,
      });
    }
    return out;
  }, [seed, lines]);

  // Calculate total width
  const totalWidth = bars.reduce((acc, b) => acc + b.w + b.gap, 0);

  return (
    <div className={`relative inline-block ${className}`}>
      <svg
        viewBox={`0 0 ${totalWidth} ${height}`}
        width="100%"
        height={height}
        preserveAspectRatio="none"
        role="img"
        aria-label={label ?? 'Animated barcode'}
      >
        {(() => {
          let x = 0;
          return bars.map((b, i) => {
            const rect = (
              <motion.rect
                key={i}
                x={x}
                y={0}
                width={b.w}
                height={height}
                fill={color}
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{
                  delay: i * 0.012,
                  duration: 0.4,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                style={{ transformOrigin: 'bottom' }}
              />
            );
            x += b.w + b.gap;
            return rect;
          });
        })()}
      </svg>
      {label && (
        <div className="mt-2 text-[10px] tracking-[0.4em] uppercase opacity-60 font-mono">
          {label}
        </div>
      )}
    </div>
  );
}
