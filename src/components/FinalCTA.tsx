import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Mail, MessageCircle } from 'lucide-react';
import AnimatedBarcode from './primitives/AnimatedBarcode';
import {
  EMAIL,
  SCHEDULE_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '../contact';

export default function FinalCTA() {
  return (
    <section id="cta" className="relative bg-ivory text-midnight overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-20 w-[60vw] max-w-[600px] opacity-[0.08]"
      >
        <AnimatedBarcode seed={200} lines={90} height={260} color="#0A0E27" />
      </div>

      <div className="section-padding pt-24 md:pt-40 pb-32 md:pb-40 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-terracotta font-semibold">
            Let's do this
          </div>
          <h2 className="mt-5 headline text-6xl md:text-8xl lg:text-[10rem] text-midnight">
            Let's digitize your{' '}
            <span className="font-serif italic font-normal text-terracotta">
              dukaan
            </span>
            .
          </h2>
          <p className="mt-8 text-midnight/70 text-lg md:text-xl max-w-2xl leading-relaxed">
            One decision now saves a thousand bills later. Ping us on WhatsApp
            — the fastest way to get started — or pick a time for a Google Meet
            walkthrough before you commit.
          </p>
        </motion.div>

        <div className="mt-12 md:mt-16 flex flex-col sm:flex-row gap-3 sm:gap-4">
          {/* PRIMARY: WhatsApp */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-between gap-4 rounded-full bg-lime text-midnight px-6 py-5 min-h-[56px] font-semibold hover:shadow-lime transition-all active:scale-[0.98]"
            aria-label={`Accept proposal on WhatsApp at ${WHATSAPP_DISPLAY}`}
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center size-8 rounded-full bg-midnight text-lime">
                <MessageCircle className="size-4" strokeWidth={2.5} />
              </span>
              Accept on WhatsApp — ₹ 25,000
            </span>
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </a>

          {/* SECONDARY: Google Meet scheduling */}
          <a
            href={SCHEDULE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-midnight text-ivory px-6 py-5 min-h-[56px] font-semibold hover:shadow-editorial transition active:scale-[0.98]"
            aria-label="Schedule a Google Meet call"
          >
            <Calendar className="size-5" />
            Schedule on Google Meet
          </a>
        </div>

        {/* Contact row */}
        <div className="mt-16 md:mt-24 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {/* WhatsApp — primary */}
          <ContactCard
            icon={<MessageCircle className="size-5" />}
            label="WhatsApp · Primary"
            value={WHATSAPP_DISPLAY}
            href={WHATSAPP_URL}
            primary
            external
          />
          <ContactCard
            icon={<Mail className="size-5" />}
            label="Email"
            value={EMAIL}
            href={`mailto:${EMAIL}?subject=${encodeURIComponent('FBT Retail Proposal — Enquiry')}`}
          />
          <ContactCard
            icon={<Calendar className="size-5" />}
            label="Google Meet"
            value="Schedule a slot"
            href={SCHEDULE_URL}
            external
          />
        </div>

        <div className="mt-16 flex items-center justify-between">
          <p className="text-xs text-midnight/50">
            Quote valid for 30 days from the date of this proposal.
          </p>
          <p className="text-xs text-midnight/50 font-mono tracking-widest">
            FBT · 2026
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  primary,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  primary?: boolean;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external
        ? { target: '_blank', rel: 'noopener noreferrer' }
        : {})}
      className={`group rounded-2xl p-5 transition ${
        primary
          ? 'bg-midnight text-ivory border border-lime/40 shadow-editorial hover:shadow-lime'
          : 'bg-white border border-midnight/10 hover:border-midnight/30 hover:shadow-editorial'
      }`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`inline-flex items-center justify-center size-10 rounded-full ${
            primary ? 'bg-lime text-midnight' : 'bg-lime/60 text-midnight'
          }`}
        >
          {icon}
        </div>
        <div>
          <div
            className={`text-[10px] uppercase tracking-[0.25em] ${
              primary ? 'text-lime' : 'text-midnight/50'
            }`}
          >
            {label}
          </div>
          <div
            className={`font-display text-lg transition ${
              primary
                ? 'text-ivory group-hover:text-lime'
                : 'text-midnight group-hover:text-terracotta'
            }`}
          >
            {value}
          </div>
        </div>
      </div>
    </a>
  );
}
