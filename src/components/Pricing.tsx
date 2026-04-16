import PricingCard from './primitives/PricingCard';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { motion } from 'framer-motion';

const FIVE_YEAR_DATA = [
  { name: 'DIY Freelancer', cost: 230000, color: '#E87C5B' },
  { name: 'SaaS Subscription', cost: 105000, color: '#8B93A7' },
  { name: 'FBT Custom', cost: 265000, color: '#C6FF3D' },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-ivory text-midnight">
      <div className="section-padding pt-20 md:pt-32 pb-20 md:pb-32">
        <div className="max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-terracotta font-semibold">
            Pricing
          </div>
          <h2 className="mt-5 headline text-5xl md:text-7xl lg:text-8xl text-midnight">
            Three paths.{' '}
            <span className="font-serif italic font-normal text-terracotta">
              One
            </span>{' '}
            that makes sense.
          </h2>
          <p className="mt-6 text-midnight/70 text-lg max-w-2xl leading-relaxed">
            Not a trick. Here's what each option actually costs, upfront and
            long-term. You decide.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-5 md:gap-6">
          <PricingCard
            variant="plain"
            eyebrow="Option 1"
            title="Build It Yourself"
            priceLine="₹ 80K – 1.5L"
            subPrice="Freelancer developer"
            features={[
              { text: 'Timeline: 3-6 months (if it finishes)' },
              { text: 'Ongoing fixes: ₹ 5-10K per bug' },
              { text: 'No guarantee of completion', good: false },
              { text: 'You manage the developer', good: false },
              { text: 'Code you may or may not get', good: false },
            ]}
            verdict={{ text: 'Overwhelming, risky', tone: 'negative' }}
          />

          <PricingCard
            variant="warning"
            eyebrow="Option 2"
            title="Ready-Made SaaS"
            priceLine="₹ 15-30K setup"
            subPrice="Vyapar · Marg · Tally style"
            features={[
              { text: 'Subscription: ₹ 8-15K / year (forever)' },
              { text: 'Customization: not possible', good: false },
              { text: 'Generic features you don\'t need', good: false },
              { text: 'Data locked in their servers', good: false },
              { text: 'Training fee extra', good: false },
            ]}
            verdict={{ text: 'Rigid, expensive long-term', tone: 'warning' }}
          />

          <PricingCard
            variant="highlighted"
            eyebrow="Option 3 · Us"
            title="FBT Custom Build"
            priceLine="₹ 25,000"
            subPrice="One-time dev + setup"
            features={[
              { text: 'Timeline: 30 days to MVP' },
              { text: 'Monthly maintenance: ₹ 20K (optional)' },
              { text: 'Fully customized for YOUR shop' },
              { text: 'WhatsApp / SMS included' },
              { text: 'Unlimited products & bills' },
              { text: 'Training + on-site support' },
              { text: 'Own your code, own your data, forever' },
            ]}
            verdict={{ text: 'Best value, built for you', tone: 'positive' }}
            cta={
              <a
                href="#cta"
                className="btn-primary w-full"
                aria-label="Accept proposal"
              >
                Accept Proposal
              </a>
            }
          />
        </div>

        {/* 5-year chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.6 }}
          className="mt-14 md:mt-20 rounded-3xl bg-midnight text-ivory p-6 md:p-10 overflow-hidden"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-lime font-semibold">
                5-Year Total Cost
              </div>
              <h3 className="mt-2 font-display text-3xl md:text-4xl">
                What each path actually costs.
              </h3>
            </div>
            <p className="text-ivory/60 text-sm max-w-sm">
              FBT costs slightly more long-term — but you own the software,
              the data, and the roadmap. That's the difference.
            </p>
          </div>

          <div className="h-64 md:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={FIVE_YEAR_DATA}
                margin={{ top: 10, right: 10, left: 0, bottom: 20 }}
              >
                <CartesianGrid
                  stroke="rgba(250,247,242,0.08)"
                  strokeDasharray="2 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="rgba(250,247,242,0.55)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="rgba(250,247,242,0.45)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(198,255,61,0.08)' }}
                  contentStyle={{
                    background: '#0A0E27',
                    border: '1px solid rgba(250,247,242,0.1)',
                    borderRadius: 12,
                    color: '#FAF7F2',
                  }}
                  formatter={(v: number) => [`₹ ${v.toLocaleString('en-IN')}`, 'Cost']}
                />
                <Bar dataKey="cost" radius={[10, 10, 0, 0]}>
                  {FIVE_YEAR_DATA.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
            <Legend label="DIY Freelancer" value="₹ 2,30,000+" tone="terracotta" />
            <Legend label="SaaS Subscription" value="₹ 1,05,000+" tone="muted" />
            <Legend label="FBT Custom" value="₹ 2,65,000 · owned" tone="lime" />
          </div>
        </motion.div>

        {/* Why we're cheaper callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 md:mt-14 rounded-3xl border border-terracotta/30 bg-terracotta/5 p-6 md:p-8"
        >
          <div className="text-xs uppercase tracking-[0.3em] text-terracotta font-semibold">
            Honest note
          </div>
          <h4 className="mt-2 font-display text-2xl md:text-3xl text-midnight leading-snug max-w-2xl">
            Why we're cheaper: we're a lean team building our portfolio.
          </h4>
          <p className="mt-3 text-midnight/70 max-w-2xl leading-relaxed">
            This is your price because you're our launch partner. Your dukaan
            becomes our first case study. You get premium software at a
            founder's price — we get a real-world reference. Fair trade.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Legend({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'terracotta' | 'muted' | 'lime';
}) {
  const colorClass =
    tone === 'lime'
      ? 'text-lime'
      : tone === 'terracotta'
        ? 'text-terracotta'
        : 'text-ivory/70';
  return (
    <div className="rounded-2xl bg-ivory/[0.03] border border-ivory/5 px-4 py-3">
      <div className="text-[10px] tracking-[0.25em] uppercase text-ivory/50">
        {label}
      </div>
      <div className={`font-display text-xl ${colorClass} mt-1`}>{value}</div>
    </div>
  );
}
