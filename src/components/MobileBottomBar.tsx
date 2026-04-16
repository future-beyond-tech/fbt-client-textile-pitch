import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { WHATSAPP_URL } from '../contact';

export default function MobileBottomBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, 'change', (v) => {
    setShow(v > 600);
  });

  return (
    <motion.div
      aria-hidden={!show}
      initial={{ y: 120, opacity: 0 }}
      animate={{ y: show ? 0 : 120, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
      className="md:hidden fixed bottom-0 inset-x-0 z-40 pb-[env(safe-area-inset-bottom)] p-3"
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-between gap-3 rounded-full bg-lime text-midnight px-5 py-4 min-h-[56px] font-semibold shadow-lime active:scale-[0.98] transition"
        aria-label="Accept proposal on WhatsApp"
      >
        <span className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center size-8 rounded-full bg-midnight text-lime">
            <MessageCircle className="size-4" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg">₹ 25,000</span>
          <span className="h-5 w-px bg-midnight/30" />
          <span className="text-sm">WhatsApp us</span>
        </span>
        <ArrowRight className="size-5" />
      </a>
    </motion.div>
  );
}
