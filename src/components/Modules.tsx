import { motion } from 'framer-motion';
import {
  Barcode,
  Zap,
  Users,
  UserCircle2,
  MessageCircleHeart,
  FileCheck2,
  Bell,
  ArrowRight,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';

type Module = {
  n: string;
  icon: ReactNode;
  title: string;
  tag: string;
  body: string;
  features: string[];
  accent: 'lime' | 'terracotta' | 'ivory';
};

const MODULES: Module[] = [
  {
    n: '01',
    icon: <Barcode className="size-7" strokeWidth={1.5} />,
    title: 'Barcode & Inventory',
    tag: 'Generate. Print. Stick. Done.',
    body: 'The backbone. Every product gets a unique barcode the moment you add it. Inventory counts move on their own.',
    features: [
      'Unlimited SKUs',
      'Bulk barcode print',
      'Low-stock alerts',
      'Variants by size/color',
    ],
    accent: 'lime',
  },
  {
    n: '02',
    icon: <Zap className="size-7" strokeWidth={1.5} />,
    title: 'Lightning Billing',
    tag: '3-second checkouts, every time.',
    body: 'Scan, scan, scan, print. Handles queues on weekend rushes without breaking a sweat.',
    features: [
      'USB/BT scanner support',
      'Split tender (cash + UPI)',
      'Discounts & coupons',
      'Thermal printer ready',
    ],
    accent: 'lime',
  },
  {
    n: '03',
    icon: <Users className="size-7" strokeWidth={1.5} />,
    title: 'Staff Management',
    tag: 'Who sold what, when, how much.',
    body: 'Each cashier has their own login. Every bill signed, every shift tracked, every rupee accounted for.',
    features: [
      'Per-staff login',
      'Shift reports',
      'Commission tracking',
      'Permission levels',
    ],
    accent: 'terracotta',
  },
  {
    n: '04',
    icon: <UserCircle2 className="size-7" strokeWidth={1.5} />,
    title: 'Customer Profiles',
    tag: 'Every shopper, remembered.',
    body: 'Mobile number at billing → instant profile. Purchase history, favorite items, loyalty points, birthdays.',
    features: [
      'Phone-based lookup',
      'Purchase history',
      'Loyalty points',
      'Birthday tagging',
    ],
    accent: 'ivory',
  },
  {
    n: '05',
    icon: <MessageCircleHeart className="size-7" strokeWidth={1.5} />,
    title: 'WhatsApp Greetings',
    tag: 'Birthdays. Offers. Loyalty.',
    body: 'Automated birthday wishes. Festive offers. Re-engagement messages. They stay yours.',
    features: [
      'Birthday automation',
      'Festival blasts',
      'Offer broadcasts',
      'Digital receipts',
    ],
    accent: 'lime',
  },
  {
    n: '06',
    icon: <FileCheck2 className="size-7" strokeWidth={1.5} />,
    title: 'GST Made Simple',
    tag: 'Compliant invoices, automatic returns.',
    body: 'Per-SKU HSN codes, GST auto-calculated. Export GSTR-1, GSTR-3B reports in a click.',
    features: [
      'HSN mapping',
      'Auto GST slabs',
      'GSTR exports',
      'CA-ready reports',
    ],
    accent: 'terracotta',
  },
  {
    n: '07',
    icon: <Bell className="size-7" strokeWidth={1.5} />,
    title: 'Smart Stock Alerts',
    tag: 'Never run out. Never overstock.',
    body: 'Learns your sell-through velocity per SKU. Alerts when you should reorder. Flags dead stock.',
    features: [
      'Re-order triggers',
      'Dead stock flags',
      'Velocity charts',
      'Seasonal patterns',
    ],
    accent: 'ivory',
  },
];

export default function Modules() {
  return (
    <section id="modules" className="relative bg-ivory text-midnight">
      <div className="section-padding pt-20 md:pt-32 pb-8 md:pb-12">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-terracotta font-semibold">
            The Seven Modules
          </div>
          <h2 className="mt-5 headline text-5xl md:text-7xl lg:text-8xl text-midnight">
            Seven pieces. One{' '}
            <span className="font-serif italic font-normal text-terracotta">
              dukaan
            </span>{' '}
            that runs itself.
          </h2>
          <p className="mt-6 text-midnight/70 text-lg max-w-2xl">
            Swipe sideways on mobile, or scroll vertically on desktop. Tap any
            card to see what's inside.
          </p>
        </div>
      </div>

      {/* Mobile: horizontal scroll. Desktop: grid. */}
      <div className="pb-20 md:pb-32">
        <div className="h-scroll flex md:hidden gap-4 px-5 overflow-x-auto pb-4">
          {MODULES.map((m) => (
            <div key={m.n} className="h-snap-item flex-none w-[82%] max-w-sm">
              <ModuleCard m={m} />
            </div>
          ))}
        </div>
        <div className="hidden md:grid section-padding grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((m) => (
            <ModuleCard key={m.n} m={m} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ModuleCard({ m }: { m: Module }) {
  const [open, setOpen] = useState(false);

  const accentClass = {
    lime: 'from-lime/30 to-lime/0 border-lime/25',
    terracotta: 'from-terracotta/25 to-terracotta/0 border-terracotta/30',
    ivory: 'from-midnight/5 to-midnight/0 border-midnight/10',
  }[m.accent];

  const accentText = {
    lime: 'text-midnight bg-lime',
    terracotta: 'text-ivory bg-terracotta',
    ivory: 'text-ivory bg-midnight',
  }[m.accent];

  return (
    <motion.button
      onClick={() => setOpen((o) => !o)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className={`relative text-left w-full rounded-3xl p-6 md:p-7 bg-gradient-to-br ${accentClass} bg-white border hover:shadow-editorial transition-shadow overflow-hidden`}
    >
      <div className="flex items-start justify-between">
        <div
          className={`inline-flex items-center justify-center size-12 rounded-2xl ${accentText}`}
        >
          {m.icon}
        </div>
        <span className="font-mono text-[10px] tracking-[0.3em] text-midnight/40">
          {m.n}
        </span>
      </div>

      <h3 className="mt-6 font-display text-2xl md:text-[28px] leading-tight text-midnight">
        {m.title}
      </h3>
      <p className="mt-2 text-sm text-midnight/60 italic">{m.tag}</p>
      <p className="mt-4 text-sm text-midnight/70 leading-relaxed">{m.body}</p>

      <motion.ul
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="mt-4 overflow-hidden text-sm text-midnight/75 space-y-1.5"
      >
        {m.features.map((f) => (
          <li key={f} className="flex gap-2">
            <span className="text-terracotta">→</span> {f}
          </li>
        ))}
      </motion.ul>

      <div className="mt-5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-midnight/60">
        {open ? 'Hide details' : 'Read more'}
        <ArrowRight
          className={`size-3.5 transition-transform ${open ? 'rotate-90' : ''}`}
        />
      </div>
    </motion.button>
  );
}
