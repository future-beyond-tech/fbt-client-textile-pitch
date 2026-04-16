import { motion } from 'framer-motion';
import { ShieldCheck, Code2, Store, HeartHandshake } from 'lucide-react';

export default function Trust() {
  return (
    <section id="trust" className="relative bg-ivory text-midnight">
      <div className="section-padding pt-20 md:pt-32 pb-20 md:pb-32">
        <div className="grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <div className="text-xs uppercase tracking-[0.3em] text-terracotta font-semibold">
              Why FBT?
            </div>
            <h2 className="mt-5 headline text-5xl md:text-7xl text-midnight">
              Built by people who{' '}
              <span className="font-serif italic font-normal text-terracotta">
                actually
              </span>{' '}
              sell.
            </h2>
            <p className="mt-6 text-midnight/70 text-lg leading-relaxed">
              FBT is founded by developers who also run their own retail
              business, Fyros. We solved barcode-based inventory for our own
              shop first. Now we're offering it to you — polished, proven, and
              priced for a dukaan owner, not a Silicon Valley CFO.
            </p>
          </div>

          <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
            <TrustCard
              icon={<Store className="size-6" />}
              title="We run a shop too"
              body="We've felt the weekend rush, the stock surprise, the customer who came back for 'that one kurta'. Our software is shaped by those moments."
            />
            <TrustCard
              icon={<Code2 className="size-6" />}
              title="Code is yours"
              body="On project close, we hand over the source code. No lock-in, no hostage fees. You can hire anyone to extend it later."
            />
            <TrustCard
              icon={<HeartHandshake className="size-6" />}
              title="Founders, not account managers"
              body="When you call, you reach the person who built the billing screen. One WhatsApp group. Fast answers."
            />
            <TrustCard
              icon={<ShieldCheck className="size-6" />}
              title="Data is yours"
              body="Your customer list, your sales, your inventory — hosted where you want it. Your own VPS, or our managed server. Portable either way."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustCard({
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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl bg-midnight text-ivory p-6"
    >
      <div className="inline-flex items-center justify-center size-11 rounded-full bg-lime text-midnight">
        {icon}
      </div>
      <h3 className="mt-5 font-display text-xl">{title}</h3>
      <p className="mt-2 text-sm text-ivory/70 leading-relaxed">{body}</p>
    </motion.div>
  );
}
