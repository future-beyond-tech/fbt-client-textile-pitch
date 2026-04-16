import { motion } from 'framer-motion';
import { Rocket } from 'lucide-react';

type Phase = {
  week: string;
  title: string;
  items: string[];
  accent?: boolean;
};

const PHASES: Phase[] = [
  {
    week: 'Week 1',
    title: 'Requirements lock + Design',
    items: ['Discovery workshop at your shop', 'UI mockups signed off', 'Data migration plan'],
  },
  {
    week: 'Week 2-3',
    title: 'Core billing + barcode engine',
    items: ['POS UI', 'Barcode generator', 'Scanner integration', 'Thermal print'],
  },
  {
    week: 'Week 4',
    title: 'Inventory + GST module',
    items: ['Stock movements', 'HSN mapping', 'GST slabs', 'Invoice formats'],
    accent: true,
  },
  {
    week: 'Week 5-6',
    title: 'Customer, staff, notifications',
    items: ['Customer profiles', 'Staff logins', 'WhatsApp integration', 'Reports'],
  },
  {
    week: 'Week 7',
    title: 'Testing at your shop',
    items: ['2-day staff training', 'Parallel runs', 'Edge-case fixes'],
  },
  {
    week: 'Week 8',
    title: 'Go-live + training',
    items: ['Full switch-over', 'On-site support', 'Handover docs', 'First-week monitoring'],
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="relative bg-midnight text-ivory overflow-hidden">
      <div className="section-padding pt-20 md:pt-32 pb-20 md:pb-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <div className="eyebrow">Timeline</div>
            <h2 className="mt-5 headline text-5xl md:text-7xl lg:text-8xl">
              Eight weeks.{' '}
              <span className="font-serif italic font-normal text-lime">
                Zero
              </span>{' '}
              surprises.
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-lime text-midnight px-4 py-2.5 font-semibold self-start">
            <Rocket className="size-4" strokeWidth={2.5} />
            MVP ready in 30 days
          </div>
        </div>

        {/* Gantt-style */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-8 gap-3 md:gap-4 items-stretch">
            {PHASES.map((p, i) => (
              <GanttBar key={i} phase={p} index={i} />
            ))}
          </div>

          <div className="mt-8 text-xs text-ivory/50 uppercase tracking-[0.3em] hidden md:flex justify-between">
            <span>Week 1</span>
            <span>Week 4 · MVP</span>
            <span>Week 8 · Live</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function GanttBar({ phase, index }: { phase: Phase; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={`relative rounded-2xl p-5 min-h-[180px] border ${
        phase.accent
          ? 'bg-lime/10 border-lime/40'
          : 'bg-inkblue border-ivory/10'
      }`}
    >
      <div
        className={`text-[10px] tracking-[0.3em] uppercase font-semibold ${
          phase.accent ? 'text-lime' : 'text-ivory/50'
        }`}
      >
        {phase.week}
      </div>
      <h3 className="mt-3 font-display text-lg leading-snug">{phase.title}</h3>
      <ul className="mt-3 space-y-1 text-xs text-ivory/70">
        {phase.items.map((it) => (
          <li key={it} className="flex gap-2">
            <span className="text-lime">·</span>
            {it}
          </li>
        ))}
      </ul>
      {phase.accent && (
        <div className="absolute -top-2 right-3 text-[9px] font-bold tracking-[0.25em] uppercase bg-lime text-midnight rounded-full px-2 py-0.5">
          MVP
        </div>
      )}
    </motion.div>
  );
}
