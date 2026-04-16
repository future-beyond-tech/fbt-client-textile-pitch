import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

type Props = {
  index: number;
  title: string;
  description: string;
  icon: ReactNode;
  children?: ReactNode;
  align?: 'left' | 'right';
};

export default function WorkflowStage({
  index,
  title,
  description,
  icon,
  children,
  align = 'left',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: '-35% 0px -35% 0px' });

  return (
    <motion.div
      ref={ref}
      className="relative"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div
        className={`flex flex-col md:flex-row gap-6 md:gap-10 items-start ${
          align === 'right' ? 'md:flex-row-reverse' : ''
        }`}
      >
        <div
          className={`relative flex-none rounded-3xl p-6 md:p-8 bg-midnight border transition-all duration-500 ${
            inView
              ? 'border-lime/60 shadow-lime'
              : 'border-ivory/10 shadow-none'
          }`}
          style={{ minWidth: 'min(84vw, 280px)' }}
        >
          <div
            className={`flex items-center gap-3 text-xs uppercase tracking-[0.3em] transition-colors ${
              inView ? 'text-lime' : 'text-ivory/40'
            }`}
          >
            <span className="font-mono">0{index}</span>
            <span className="h-px w-8 bg-current opacity-40" />
            <span>Stage</span>
          </div>
          <div className="mt-6 text-ivory">{icon}</div>
          <h3 className="mt-4 font-display text-2xl md:text-3xl leading-tight text-ivory">
            {title}
          </h3>
          <p className="mt-3 text-ivory/70 text-sm md:text-base max-w-xs leading-relaxed">
            {description}
          </p>
          {/* Glow ring */}
          <div
            aria-hidden
            className={`pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-500 ${
              inView ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(60% 60% at 50% 0%, rgba(198,255,61,0.18), transparent 70%)',
            }}
          />
        </div>
        {children && (
          <div className="flex-1 w-full min-w-0 self-center">{children}</div>
        )}
      </div>
    </motion.div>
  );
}
