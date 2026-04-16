import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const FAQS = [
  {
    q: 'What if I want to add features later?',
    a: 'We build modular from day one. New features (loyalty tiers, ecommerce, multi-shop) can be added as a scoped upgrade — we quote, you approve, we build. Most additions take 1-2 weeks.',
  },
  {
    q: 'Do I need internet all the time?',
    a: 'No. The app works offline for billing and inventory. When the internet comes back, it syncs in the background. Your shop keeps running even if the broadband is flaky.',
  },
  {
    q: 'What happens if my PC crashes?',
    a: 'Data is backed up daily to secure storage. Re-install the app on any Windows PC, log in, and you\'re back to where you left off in under an hour.',
  },
  {
    q: 'Can my staff learn this easily?',
    a: 'Yes. The billing screen has two buttons: scan and print. We do a 2-hour on-site training, and stay on WhatsApp for the first 2 weeks to answer any question.',
  },
  {
    q: 'Is my customer data safe?',
    a: 'Customer data stays in your database, on your server or ours — your choice. Encrypted at rest, backed up nightly. You can export or delete it any time.',
  },
  {
    q: 'What does the ₹20K monthly maintenance cover?',
    a: 'Hosting, backups, WhatsApp/SMS credits, bug fixes, small tweaks, and priority support. No hidden charges. Cancel any month with 30 days notice — you still keep the software.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. The ₹25K build is one-time — that\'s yours forever. Monthly maintenance is opt-in. Cancel with 30 days notice. You keep the code, the data, and the peace of mind.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-midnight text-ivory">
      <div className="section-padding pt-20 md:pt-32 pb-20 md:pb-32">
        <div className="max-w-3xl">
          <div className="eyebrow">FAQ</div>
          <h2 className="mt-5 headline text-5xl md:text-7xl lg:text-8xl">
            Questions you{' '}
            <span className="font-serif italic font-normal text-lime">
              should
            </span>{' '}
            ask.
          </h2>
        </div>

        <div className="mt-12 md:mt-16 max-w-3xl">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="border-b border-ivory/10 first:border-t"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 py-5 md:py-7 text-left min-h-[44px]"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg md:text-2xl leading-snug">
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex-none inline-flex items-center justify-center size-9 rounded-full border ${
                      isOpen
                        ? 'bg-lime text-midnight border-lime'
                        : 'border-ivory/20 text-ivory/70'
                    }`}
                  >
                    <Plus className="size-4" strokeWidth={2.5} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 md:pb-8 text-ivory/70 max-w-2xl leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
