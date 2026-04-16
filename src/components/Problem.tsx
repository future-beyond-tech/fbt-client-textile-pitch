import { motion } from 'framer-motion';
import { FileX, PackageSearch, UserX, Scan } from 'lucide-react';

export default function Problem() {
  return (
    <section id="problem" className="relative bg-ivory text-midnight">
      <div className="section-padding py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-terracotta font-semibold">
            The Problem
          </div>
          <h2 className="mt-5 headline text-5xl md:text-7xl lg:text-8xl text-midnight">
            Every handwritten bill is a{' '}
            <span className="font-serif italic font-normal text-terracotta">
              lost
            </span>{' '}
            customer.
          </h2>
          <p className="mt-6 text-midnight/70 text-lg md:text-xl max-w-2xl leading-relaxed">
            Every missing stock count is lost revenue. You run a ₹50,000-a-day
            dukaan — it deserves software built for it.
          </p>
        </div>

        {/* Split screen */}
        <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-6 md:gap-10">
          {/* Today */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl bg-terracotta/10 border border-terracotta/20 p-6 md:p-10 overflow-hidden"
          >
            <div className="text-[10px] tracking-[0.35em] uppercase text-terracotta font-semibold">
              Today
            </div>
            <h3 className="mt-3 font-display text-3xl md:text-4xl text-midnight">
              Paper. Pen. Pray.
            </h3>

            {/* handwritten illustration */}
            <div className="mt-8 relative h-56 md:h-64">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ rotate: -6 + i * 3, y: i * 12 }}
                  animate={{
                    rotate: [-6 + i * 3, -4 + i * 3, -6 + i * 3],
                    y: [i * 12, i * 12 - 2, i * 12],
                  }}
                  transition={{
                    duration: 4 + i,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute left-4 md:left-10 top-0 w-44 md:w-56 rounded bg-ivory shadow-lg p-4 font-serif border border-midnight/10"
                  style={{ zIndex: 10 - i, left: `${i * 18}px`, top: `${i * 12}px` }}
                >
                  <div className="text-[10px] text-midnight/50">BILL #00{i + 1}2</div>
                  <div className="mt-2 space-y-1">
                    <div className="h-1.5 w-3/4 bg-midnight/15 rounded-full" />
                    <div className="h-1.5 w-1/2 bg-midnight/15 rounded-full" />
                    <div className="h-1.5 w-5/6 bg-midnight/15 rounded-full" />
                    <div className="h-1.5 w-2/5 bg-midnight/15 rounded-full" />
                  </div>
                  <div className="mt-3 flex justify-between items-end">
                    <div className="text-[10px] text-midnight/40">total</div>
                    <div className="font-display text-sm text-midnight">
                      ₹{[499, 1299, 899, 1799][i]}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <ul className="mt-6 space-y-3 text-sm text-midnight/70">
              <li>— No way to track what sold.</li>
              <li>— Stock counts live in your head.</li>
              <li>— Customer? Who was that again?</li>
            </ul>
          </motion.div>

          {/* Tomorrow */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative rounded-3xl bg-midnight text-ivory p-6 md:p-10 overflow-hidden shadow-editorial"
          >
            <div className="text-[10px] tracking-[0.35em] uppercase text-lime font-semibold">
              Tomorrow
            </div>
            <h3 className="mt-3 font-display text-3xl md:text-4xl">
              Scan. Billed. Done.
            </h3>

            {/* POS mockup illustration */}
            <div className="mt-8 rounded-2xl border border-ivory/10 bg-inkblue overflow-hidden">
              <div className="flex items-center gap-1.5 p-3 border-b border-ivory/5">
                <span className="size-2 rounded-full bg-terracotta" />
                <span className="size-2 rounded-full bg-lime" />
                <span className="size-2 rounded-full bg-ivory/30" />
                <span className="ml-2 text-[10px] uppercase tracking-widest text-ivory/40">
                  FBT POS
                </span>
              </div>
              <div className="p-4 text-xs">
                <div className="flex items-center gap-2 text-ivory/70">
                  <Scan className="size-3.5 text-lime" />
                  <span>SCAN 8472-93</span>
                  <span className="ml-auto text-lime">✓</span>
                </div>
                <div className="mt-2 flex justify-between">
                  <span>Cotton Tee × 1</span>
                  <span>₹ 499</span>
                </div>
                <div className="mt-1 flex justify-between">
                  <span>Denim Jeans × 1</span>
                  <span>₹ 1,299</span>
                </div>
                <div className="mt-1 flex justify-between">
                  <span>Kajal Pencil × 2</span>
                  <span>₹ 298</span>
                </div>
                <div className="mt-3 pt-3 border-t border-dashed border-ivory/10 flex items-end justify-between">
                  <div className="text-[10px] uppercase tracking-widest text-ivory/50">
                    Total
                  </div>
                  <div className="font-display text-xl text-lime">
                    ₹ 2,208
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-ivory/70">
              <li>— Every sale, automatically recorded.</li>
              <li>— Stock updates in real-time.</li>
              <li>— Customers remembered, rewarded.</li>
            </ul>
          </motion.div>
        </div>

        {/* Pain points */}
        <div className="mt-16 md:mt-24 grid md:grid-cols-3 gap-4 md:gap-6">
          <PainPoint
            icon={<FileX className="size-6" />}
            title="₹50K daily, zero digital record"
            body="A single-page spreadsheet of yesterday would already be an upgrade. You deserve better than a paper trail."
          />
          <PainPoint
            icon={<PackageSearch className="size-6" />}
            title="No idea what's selling, what's stuck"
            body="Some items fly off the shelf. Others collect dust. Without data, you're guessing what to reorder."
          />
          <PainPoint
            icon={<UserX className="size-6" />}
            title="Customers forgotten after they leave"
            body="They spent ₹2,000 yesterday. By today, they're a stranger again. Every shop has regulars — yours should know them."
          />
        </div>
      </div>
    </section>
  );
}

function PainPoint({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-midnight/10 bg-white p-6 hover:shadow-editorial transition-shadow"
    >
      <div className="inline-flex items-center justify-center size-11 rounded-full bg-terracotta/15 text-terracotta">
        {icon}
      </div>
      <h4 className="mt-5 font-display text-xl text-midnight leading-snug">
        {title}
      </h4>
      <p className="mt-3 text-sm text-midnight/65 leading-relaxed">{body}</p>
    </motion.div>
  );
}
