import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import {
  Truck,
  LaptopMinimal,
  Barcode,
  Printer,
  ShoppingBag,
  Database,
} from 'lucide-react';
import WorkflowStage from './primitives/WorkflowStage';
import AnimatedBarcode from './primitives/AnimatedBarcode';
import ScanDemo from './primitives/ScanDemo';

export default function Workflow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  return (
    <section
      id="flow"
      ref={containerRef}
      className="relative bg-midnight text-ivory overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 -right-40 w-[50vw] opacity-[0.05]"
      >
        <AnimatedBarcode seed={33} lines={80} height={260} color="#FAF7F2" />
      </div>

      <div className="section-padding pt-20 md:pt-32 pb-16 md:pb-24 relative">
        <div className="max-w-3xl">
          <div className="eyebrow">The Complete Flow</div>
          <h2 className="mt-5 headline text-5xl md:text-7xl lg:text-8xl">
            From truck to{' '}
            <span className="font-serif italic font-normal text-lime">
              till
            </span>
            , in six stages.
          </h2>
          <p className="mt-6 text-ivory/70 text-lg md:text-xl max-w-2xl leading-relaxed">
            Stock comes in. Barcodes go on. Customers walk out with a printed
            bill. Stock, sales, and customer history update themselves.
          </p>
        </div>

        {/* Timeline spine */}
        <div className="relative mt-16 md:mt-24">
          <div
            aria-hidden
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-ivory/10 md:-translate-x-1/2"
          />
          <motion.div
            aria-hidden
            style={{ height: lineHeight }}
            className="absolute left-6 md:left-1/2 top-0 w-px bg-gradient-to-b from-lime via-lime/60 to-transparent md:-translate-x-1/2"
          />

          <div className="space-y-16 md:space-y-24 relative">
            {STAGES.map((s, i) => (
              <StageRow key={i} stage={s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type Stage = {
  title: string;
  description: string;
  icon: React.ReactNode;
  visual?: React.ReactNode;
};

const STAGES: Stage[] = [
  {
    title: 'Stock Arrives',
    description:
      'Manufacturer delivers 100 T-shirts to your dukaan. Boxes waiting, ready to log.',
    icon: <Truck className="size-8" strokeWidth={1.5} />,
    visual: <DeliveryVisual />,
  },
  {
    title: 'Add to System',
    description:
      'Enter name, size, quantity, price — one time. Your product exists in the system forever.',
    icon: <LaptopMinimal className="size-8" strokeWidth={1.5} />,
    visual: <FormVisual />,
  },
  {
    title: 'Generate Barcodes',
    description:
      '100 unique barcodes created instantly. One per T-shirt. Each traceable, each unique.',
    icon: <Barcode className="size-8" strokeWidth={1.5} />,
    visual: <BarcodeBatchVisual />,
  },
  {
    title: 'Print & Stick',
    description:
      'Print on sticker sheets. Your staff sticks them on products in under 30 minutes.',
    icon: <Printer className="size-8" strokeWidth={1.5} />,
    visual: <PrintVisual />,
  },
  {
    title: 'Customer Buys',
    description:
      'Cashier scans barcode, price auto-fills, bill generates in 3 seconds.',
    icon: <ShoppingBag className="size-8" strokeWidth={1.5} />,
    visual: <ScanDemo />,
  },
  {
    title: 'Everything Updates',
    description:
      'Stock reduces. Sale recorded. Customer gets a WhatsApp receipt. You sip your chai.',
    icon: <Database className="size-8" strokeWidth={1.5} />,
    visual: <SyncVisual />,
  },
];

function StageRow({ stage, index }: { stage: Stage; index: number }) {
  const isOdd = index % 2 === 1;
  return (
    <div className="relative pl-16 md:pl-0">
      {/* Node dot */}
      <div
        aria-hidden
        className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-6 -translate-x-1/2"
      >
        <div className="size-3 rounded-full bg-lime shadow-[0_0_0_4px_rgba(198,255,61,0.18)]" />
      </div>

      <div
        className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${
          isOdd ? 'md:[direction:rtl]' : ''
        }`}
      >
        <div className={`${isOdd ? 'md:[direction:ltr]' : ''}`}>
          <WorkflowStage
            index={index + 1}
            title={stage.title}
            description={stage.description}
            icon={stage.icon}
          />
        </div>
        <div
          className={`${
            isOdd ? 'md:[direction:ltr]' : ''
          } flex md:justify-${isOdd ? 'start' : 'end'} justify-center`}
        >
          {stage.visual}
        </div>
      </div>
    </div>
  );
}

function DeliveryVisual() {
  return (
    <div className="relative w-full max-w-sm aspect-[4/3] rounded-3xl bg-gradient-to-br from-inkblue to-midnight border border-ivory/10 p-6 overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-4 grid-rows-3 gap-2 p-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="rounded bg-terracotta/30 border border-terracotta/40"
          />
        ))}
      </div>
      <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-xl bg-midnight/70 backdrop-blur p-3">
        <Truck className="size-5 text-lime" />
        <div className="text-xs">
          <div className="text-ivory">100 items delivered</div>
          <div className="text-ivory/50 text-[10px] tracking-wider mt-0.5">
            Awaiting entry
          </div>
        </div>
      </div>
    </div>
  );
}

function FormVisual() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-midnight border border-ivory/10 p-5">
      <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/50 mb-3">
        Product Entry
      </div>
      <div className="space-y-3">
        <FieldRow label="Name" value="Cotton T-Shirt" />
        <FieldRow label="Size" value="M" accent />
        <FieldRow label="Qty" value="100" />
        <FieldRow label="Price" value="₹ 499" accent />
      </div>
      <button className="mt-4 w-full rounded-full bg-lime text-midnight text-sm font-semibold py-2.5">
        Save · Generate Barcodes
      </button>
    </div>
  );
}

function FieldRow({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-ivory/[0.03] border border-ivory/5 px-3 py-2">
      <span className="text-[11px] uppercase tracking-wider text-ivory/50">
        {label}
      </span>
      <span
        className={`text-sm font-medium ${
          accent ? 'text-lime' : 'text-ivory'
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function BarcodeBatchVisual() {
  return (
    <div className="w-full max-w-sm grid grid-cols-2 gap-3">
      {[71, 83, 97, 113].map((seed, i) => (
        <motion.div
          key={seed}
          initial={{ opacity: 0, scale: 0.85, rotate: -4 + i * 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: -2 + i }}
          viewport={{ once: true }}
          transition={{
            delay: i * 0.12,
            duration: 0.5,
            ease: [0.2, 0.8, 0.2, 1],
          }}
          className="rounded-xl bg-ivory text-midnight p-3"
        >
          <AnimatedBarcode seed={seed} height={52} lines={26} color="#0A0E27" />
          <div className="mt-2 text-[9px] tracking-[0.25em] uppercase text-midnight/60 font-mono">
            SKU {8472 + i}-93
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function PrintVisual() {
  return (
    <div className="w-full max-w-sm rounded-3xl bg-gradient-to-br from-ivory to-smoke border border-ivory/20 p-5 relative overflow-hidden">
      <div className="text-[10px] tracking-[0.3em] uppercase text-midnight/60 mb-3">
        Sticker Sheet · A4
      </div>
      <div className="grid grid-cols-3 gap-2">
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="aspect-[2/1] rounded bg-white border border-midnight/15 p-1.5 flex flex-col"
          >
            <div className="flex-1 flex items-end gap-px">
              {Array.from({ length: 14 }).map((_, j) => (
                <div
                  key={j}
                  className="bg-midnight"
                  style={{
                    width: j % 3 === 0 ? 2 : 1,
                    height: '100%',
                    opacity: 0.9,
                  }}
                />
              ))}
            </div>
            <div className="text-[6px] font-mono text-midnight/60 mt-0.5 text-center">
              {8000 + i * 17}
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div
        aria-hidden
        initial={{ y: '-100%' }}
        whileInView={{ y: '110%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
        className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-terracotta/20 to-transparent"
      />
    </div>
  );
}

function SyncVisual() {
  return (
    <div className="w-full max-w-sm rounded-3xl bg-midnight border border-ivory/10 p-5">
      <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/50 mb-4">
        Real-time sync
      </div>
      <div className="space-y-2.5">
        <SyncRow label="Stock reduced by 1" />
        <SyncRow label="Sale recorded · ₹ 499" />
        <SyncRow label="Customer updated · Priya" />
        <SyncRow label="WhatsApp receipt sent" />
        <SyncRow label="Dashboard refreshed" />
      </div>
    </div>
  );
}

function SyncRow({ label }: { label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="flex items-center gap-3 text-sm text-ivory/80"
    >
      <span className="size-1.5 rounded-full bg-lime animate-pulse" />
      {label}
    </motion.div>
  );
}
