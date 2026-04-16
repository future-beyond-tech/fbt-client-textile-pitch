import { motion } from 'framer-motion';
import { Check, AlertTriangle, X, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';

type Variant = 'plain' | 'warning' | 'highlighted';

type Feature = { text: string; good?: boolean };

type Props = {
  variant: Variant;
  eyebrow: string;
  title: string;
  priceLine: string;
  subPrice?: string;
  features: Feature[];
  verdict: { text: string; tone: 'negative' | 'warning' | 'positive' };
  cta?: ReactNode;
};

const VARIANT_STYLES: Record<Variant, string> = {
  plain: 'bg-white border border-midnight/10 text-midnight',
  warning: 'bg-white border border-terracotta/30 text-midnight',
  highlighted:
    'bg-midnight text-ivory border border-lime/40 shadow-editorial relative overflow-hidden',
};

const VerdictIcon = ({ tone }: { tone: Props['verdict']['tone'] }) => {
  if (tone === 'positive')
    return <Check className="size-4" strokeWidth={3} aria-hidden />;
  if (tone === 'warning')
    return <AlertTriangle className="size-4" strokeWidth={2.5} aria-hidden />;
  return <X className="size-4" strokeWidth={3} aria-hidden />;
};

export default function PricingCard({
  variant,
  eyebrow,
  title,
  priceLine,
  subPrice,
  features,
  verdict,
  cta,
}: Props) {
  return (
    <motion.div
      className={`relative rounded-3xl p-6 md:p-8 flex flex-col h-full ${VARIANT_STYLES[variant]}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.5 }}
    >
      {variant === 'highlighted' && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-px rounded-3xl"
            style={{
              background:
                'radial-gradient(90% 70% at 50% 0%, rgba(198,255,61,0.16), transparent 70%)',
            }}
          />
          <div className="absolute top-5 right-5 flex items-center gap-1.5 rounded-full bg-lime text-midnight text-[10px] uppercase tracking-[0.25em] font-semibold px-3 py-1">
            <Sparkles className="size-3" />
            Recommended
          </div>
        </>
      )}

      <div className="relative">
        <div
          className={`text-[10px] tracking-[0.3em] uppercase font-semibold ${
            variant === 'highlighted'
              ? 'text-lime'
              : variant === 'warning'
                ? 'text-terracotta'
                : 'text-midnight/50'
          }`}
        >
          {eyebrow}
        </div>
        <h3
          className={`mt-3 font-display text-2xl md:text-3xl leading-tight ${
            variant === 'highlighted' ? 'text-ivory' : 'text-midnight'
          }`}
        >
          {title}
        </h3>
        <div
          className={`mt-4 font-display text-3xl md:text-4xl tracking-tight ${
            variant === 'highlighted' ? 'text-lime' : 'text-midnight'
          }`}
        >
          {priceLine}
        </div>
        {subPrice && (
          <div
            className={`mt-1 text-sm ${
              variant === 'highlighted' ? 'text-ivory/70' : 'text-midnight/60'
            }`}
          >
            {subPrice}
          </div>
        )}

        <ul className="mt-6 space-y-3">
          {features.map((f, i) => (
            <li
              key={i}
              className={`flex gap-3 text-sm leading-relaxed ${
                variant === 'highlighted'
                  ? 'text-ivory/80'
                  : 'text-midnight/75'
              }`}
            >
              <span
                className={`mt-0.5 flex-none inline-flex size-5 items-center justify-center rounded-full ${
                  f.good === false
                    ? variant === 'highlighted'
                      ? 'bg-ivory/10 text-ivory/70'
                      : 'bg-terracotta/15 text-terracotta'
                    : variant === 'highlighted'
                      ? 'bg-lime text-midnight'
                      : variant === 'warning'
                        ? 'bg-terracotta/10 text-terracotta'
                        : 'bg-midnight/5 text-midnight'
                }`}
              >
                {f.good === false ? (
                  <X className="size-3" strokeWidth={3} />
                ) : (
                  <Check className="size-3" strokeWidth={3} />
                )}
              </span>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-6 relative">
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
            verdict.tone === 'positive'
              ? 'bg-lime text-midnight'
              : verdict.tone === 'warning'
                ? 'bg-terracotta/15 text-terracotta'
                : 'bg-midnight/10 text-midnight'
          }`}
        >
          <VerdictIcon tone={verdict.tone} />
          {verdict.text}
        </div>
        {cta && <div className="mt-4">{cta}</div>}
      </div>
    </motion.div>
  );
}
