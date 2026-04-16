import { motion, useAnimationFrame } from 'framer-motion';
import { useRef, useState } from 'react';
import { Check } from 'lucide-react';
import AnimatedBarcode from './AnimatedBarcode';

type Props = {
  label?: string;
  sku?: string;
  price?: string;
};

export default function ScanDemo({
  label = 'COTTON TEE — M',
  sku = 'SKU 8472-93',
  price = '₹ 499',
}: Props) {
  const [scanned, setScanned] = useState(false);
  const startRef = useRef<number | null>(null);

  useAnimationFrame((t) => {
    if (startRef.current === null) startRef.current = t;
    const elapsed = t - startRef.current;
    // Cycle: scanning for 2s, then scanned state for 1.6s, repeat
    const cycle = elapsed % 3600;
    if (cycle > 2000 && !scanned) setScanned(true);
    else if (cycle < 2000 && scanned) setScanned(false);
  });

  return (
    <div className="relative w-full max-w-sm rounded-2xl border border-ivory/10 bg-midnight/70 p-5 backdrop-blur-sm shadow-editorial overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] tracking-[0.3em] uppercase text-ivory/60">
          Scanner
        </span>
        <span className="text-[10px] tracking-[0.3em] uppercase text-lime">
          {scanned ? 'Matched' : 'Reading…'}
        </span>
      </div>

      <div className="relative rounded-xl bg-ivory/5 p-4 overflow-hidden">
        <AnimatedBarcode seed={91} height={72} lines={36} color="#FAF7F2" />
        {/* Laser line */}
        {!scanned && (
          <motion.div
            aria-hidden
            className="absolute inset-x-3 h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_18px_4px_rgba(239,68,68,0.55)]"
            initial={{ top: '8%' }}
            animate={{ top: ['8%', '92%', '8%'] }}
            transition={{ duration: 2, ease: 'linear', repeat: Infinity }}
          />
        )}
        {scanned && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex items-center justify-center bg-midnight/70 backdrop-blur-[2px]"
          >
            <div className="flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-midnight font-semibold">
              <Check className="size-4" strokeWidth={3} />
              Scanned
            </div>
          </motion.div>
        )}
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <div className="font-display text-lg text-ivory">{label}</div>
          <div className="text-[11px] text-ivory/50 tracking-wider mt-0.5">
            {sku}
          </div>
        </div>
        <div className="font-display text-2xl text-lime">{price}</div>
      </div>
    </div>
  );
}
