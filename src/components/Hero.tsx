import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import AnimatedBarcode from './primitives/AnimatedBarcode';
import CountUp from './primitives/CountUp';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-midnight text-ivory grain"
    >
      {/* floating barcode motifs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-20 w-[60vw] max-w-[520px] opacity-[0.08] rotate-[14deg]"
      >
        <AnimatedBarcode seed={5} lines={72} height={200} color="#FAF7F2" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-20 -left-10 w-[70vw] max-w-[480px] opacity-[0.06] -rotate-6 hidden sm:block"
      >
        <AnimatedBarcode seed={19} lines={60} height={180} color="#FAF7F2" />
      </div>

      {/* top bar */}
      <div className="section-padding relative z-10 pt-6 md:pt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            <span className="block w-[3px] h-6 bg-lime" />
            <span className="block w-[2px] h-6 bg-ivory" />
            <span className="block w-[4px] h-6 bg-ivory" />
            <span className="block w-[2px] h-6 bg-lime" />
            <span className="block w-[3px] h-6 bg-ivory" />
          </div>
          <span className="font-display text-lg tracking-tight">FBT</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.25em] text-ivory/60">
          <a href="#flow" className="hover:text-ivory transition">Flow</a>
          <a href="#modules" className="hover:text-ivory transition">Modules</a>
          <a href="#pricing" className="hover:text-ivory transition">Pricing</a>
          <a href="#cta" className="hover:text-ivory transition">Contact</a>
        </div>
        <div className="chip">
          <span className="size-1.5 rounded-full bg-lime animate-pulse" />
          Proposal · FBT × Your Dukaan
        </div>
      </div>

      <div className="section-padding relative z-10 pt-14 md:pt-24 pb-16 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          A custom Retail Management System
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.2, 0.8, 0.2, 1] }}
          className="headline mt-5 text-[15vw] md:text-9xl lg:text-[10rem] max-w-[14ch]"
        >
          Your Shop.{' '}
          <span className="font-serif italic font-normal text-lime">
            Reimagined.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 md:mt-12 max-w-xl text-lg md:text-xl text-ivory/75 leading-relaxed"
        >
          From handwritten bills to barcode-powered billing in{' '}
          <span className="text-lime font-semibold">30 days</span>. Built for your
          shop, not borrowed from Shopify.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <button
            onClick={() => scrollTo('flow')}
            className="btn-primary group"
            aria-label="See how it works"
          >
            See How It Works
            <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
          </button>
          <button
            onClick={() => scrollTo('pricing')}
            className="btn-secondary group"
            aria-label="View pricing"
          >
            View Pricing
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </motion.div>

        {/* Animated barcode showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-7 relative">
            <AnimatedBarcode
              seed={101}
              height={140}
              lines={62}
              color="#FAF7F2"
              label="Sample SKU · 8472-93 · Cotton Tee · M"
            />
          </div>

          <div className="md:col-span-5 grid grid-cols-3 gap-4 md:gap-6 text-left">
            <Stat value={<CountUp to={50000} prefix="₹" />} label="Daily sales" />
            <Stat value={<CountUp to={100} suffix="+" />} label="Products" />
            <Stat
              value={<span className="text-lime">0</span>}
              label="Spreadsheets"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom hairline */}
      <div className="section-padding relative z-10 pb-4">
        <div className="hairline" />
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
}: {
  value: React.ReactNode;
  label: string;
}) {
  return (
    <div>
      <div className="font-display text-2xl md:text-4xl tracking-tight">
        {value}
      </div>
      <div className="mt-1 text-[10px] md:text-xs uppercase tracking-[0.25em] text-ivory/50">
        {label}
      </div>
    </div>
  );
}
