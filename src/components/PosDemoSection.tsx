import { motion } from 'framer-motion';
import MobilePOS from './primitives/MobilePOS';

export default function PosDemoSection() {
  return (
    <section
      id="demo"
      className="relative bg-midnight text-ivory overflow-hidden"
    >
      <div className="section-padding pt-20 md:pt-32 pb-20 md:pb-32 relative">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
          <div className="md:col-span-6">
            <div className="eyebrow">Live Demo</div>
            <h2 className="mt-5 headline text-5xl md:text-7xl lg:text-8xl">
              A{' '}
              <span className="font-serif italic font-normal text-lime">
                working
              </span>{' '}
              preview.
            </h2>
            <p className="mt-6 text-ivory/70 text-lg md:text-xl max-w-xl leading-relaxed">
              Not a screenshot. Not a PDF. A real POS running in your browser.
              Type an SKU, tap Add, print the bill. This is how your staff will
              work every day.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-8 grid grid-cols-3 gap-4 max-w-md"
            >
              <MiniStat value="3 sec" label="Per item" />
              <MiniStat value="< 1 min" label="Full bill" />
              <MiniStat value="∞" label="Bills / day" />
            </motion.div>

            <ul className="mt-10 space-y-2 text-ivory/80 text-sm">
              <li className="flex gap-3">
                <span className="text-lime">→</span> Try SKUs: 8472-93,
                8471-02, 9211-57
              </li>
              <li className="flex gap-3">
                <span className="text-lime">→</span> GST auto-calculates by
                product.
              </li>
              <li className="flex gap-3">
                <span className="text-lime">→</span> Tap Print Bill for the
                receipt drop.
              </li>
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-6 flex justify-center"
          >
            <MobilePOS />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl md:text-3xl text-lime">
        {value}
      </div>
      <div className="text-[10px] uppercase tracking-[0.25em] text-ivory/50 mt-1">
        {label}
      </div>
    </div>
  );
}
