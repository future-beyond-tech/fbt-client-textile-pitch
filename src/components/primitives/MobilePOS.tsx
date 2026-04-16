import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { Printer, Scan, Plus, Trash2 } from 'lucide-react';

type Product = {
  sku: string;
  name: string;
  price: number;
  gst: number; // percentage
};

const CATALOG: Product[] = [
  { sku: '8472-93', name: 'Cotton Tee — M', price: 499, gst: 5 },
  { sku: '8471-02', name: 'Denim Jeans — 32', price: 1299, gst: 5 },
  { sku: '9211-57', name: 'Kajal Pencil', price: 149, gst: 18 },
  { sku: '6703-11', name: 'Silk Kurta — L', price: 1899, gst: 5 },
  { sku: '1120-08', name: 'Lipstick — Red', price: 349, gst: 18 },
];

type CartItem = Product & { qty: number };

const inr = (n: number) => '₹ ' + n.toLocaleString('en-IN');

export default function MobilePOS() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [input, setInput] = useState('');
  const [pulse, setPulse] = useState(false);
  const [printing, setPrinting] = useState(false);

  // Auto-demo if idle: scan a random item every 2.4s until cart has 3 items
  useEffect(() => {
    if (cart.length >= 3) return;
    const t = setTimeout(() => {
      const p = CATALOG[cart.length % CATALOG.length];
      addToCart(p);
    }, 1800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart.length]);

  const addToCart = (p: Product) => {
    setPulse(true);
    setTimeout(() => setPulse(false), 400);
    setCart((prev) => {
      const existing = prev.find((c) => c.sku === p.sku);
      if (existing)
        return prev.map((c) =>
          c.sku === p.sku ? { ...c, qty: c.qty + 1 } : c,
        );
      return [...prev, { ...p, qty: 1 }];
    });
  };

  const onScan = (e: React.FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) {
      // pick random
      addToCart(CATALOG[Math.floor(Math.random() * CATALOG.length)]);
      return;
    }
    const match =
      CATALOG.find((p) => p.sku === q) ||
      CATALOG.find((p) =>
        p.name.toLowerCase().includes(q.toLowerCase()),
      ) ||
      CATALOG[Math.floor(Math.random() * CATALOG.length)];
    addToCart(match);
    setInput('');
  };

  const removeItem = (sku: string) =>
    setCart((prev) => prev.filter((c) => c.sku !== sku));

  const { subtotal, gst, total } = useMemo(() => {
    const sub = cart.reduce((a, c) => a + c.price * c.qty, 0);
    const g = cart.reduce((a, c) => a + c.price * c.qty * (c.gst / 100), 0);
    return { subtotal: sub, gst: g, total: sub + g };
  }, [cart]);

  const onPrint = () => {
    setPrinting(true);
    setTimeout(() => setPrinting(false), 2600);
  };

  return (
    <div className="relative w-full max-w-[380px] mx-auto rounded-[32px] border border-ivory/10 bg-midnight shadow-editorial overflow-hidden">
      {/* status bar */}
      <div className="flex items-center justify-between px-5 pt-4 pb-2 text-[10px] tracking-widest uppercase text-ivory/60">
        <span>FBT POS</span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-lime animate-pulse" />
          Live
        </span>
      </div>

      {/* Scan input */}
      <form onSubmit={onScan} className="px-5 pb-3">
        <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/50">
          Scan or enter SKU
        </label>
        <div
          className={`mt-2 flex items-center gap-2 rounded-2xl border px-3 py-2.5 transition ${
            pulse
              ? 'border-lime bg-lime/10'
              : 'border-ivory/15 bg-ivory/[0.03]'
          }`}
        >
          <Scan className="size-4 text-lime" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="8472-93"
            aria-label="Scan SKU"
            className="flex-1 bg-transparent text-sm text-ivory outline-none placeholder:text-ivory/30"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-full bg-lime text-midnight text-xs font-semibold px-3 py-1.5"
            aria-label="Add to cart"
          >
            <Plus className="size-3" strokeWidth={3} />
            Add
          </button>
        </div>
      </form>

      {/* Cart */}
      <div className="px-5 pb-3">
        <div className="flex items-center justify-between text-[10px] tracking-[0.3em] uppercase text-ivory/50 mb-2">
          <span>Cart</span>
          <span>{cart.length} items</span>
        </div>
        <ul className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {cart.length === 0 && (
              <motion.li
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-ivory/40 py-4 text-center"
              >
                Cart is empty. Scan a barcode to begin.
              </motion.li>
            )}
            {cart.map((c) => (
              <motion.li
                key={c.sku}
                layout
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
                className="flex items-center gap-3 rounded-xl bg-ivory/[0.04] border border-ivory/5 p-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-ivory truncate">{c.name}</div>
                  <div className="text-[10px] text-ivory/40 tracking-wider">
                    SKU {c.sku} • GST {c.gst}%
                  </div>
                </div>
                <div className="text-xs text-ivory/70 tabular-nums">
                  {c.qty} × {inr(c.price)}
                </div>
                <button
                  onClick={() => removeItem(c.sku)}
                  className="p-1 rounded-md hover:bg-ivory/10 text-ivory/60"
                  aria-label={`Remove ${c.name}`}
                >
                  <Trash2 className="size-3.5" />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      {/* Totals */}
      <div className="px-5 py-4 border-t border-ivory/5 bg-ivory/[0.02]">
        <div className="flex justify-between text-xs text-ivory/60">
          <span>Subtotal</span>
          <span className="tabular-nums">{inr(subtotal)}</span>
        </div>
        <div className="flex justify-between text-xs text-ivory/60 mt-1">
          <span>GST</span>
          <span className="tabular-nums">{inr(Math.round(gst))}</span>
        </div>
        <div className="flex justify-between items-end mt-3">
          <span className="text-[10px] tracking-[0.3em] uppercase text-ivory/50">
            Total
          </span>
          <span className="font-display text-2xl text-lime tabular-nums">
            {inr(Math.round(total))}
          </span>
        </div>
        <button
          onClick={onPrint}
          className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-full bg-lime text-midnight font-semibold py-3 active:scale-[0.98] transition"
        >
          <Printer className="size-4" />
          Print Bill
        </button>
      </div>

      {/* Print overlay */}
      <AnimatePresence>
        {printing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-midnight/90 backdrop-blur flex flex-col items-center justify-center p-6"
          >
            <motion.div
              initial={{ y: -240, rotate: -2 }}
              animate={{ y: 0, rotate: 0 }}
              exit={{ y: 240, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-ivory text-midnight w-[240px] rounded p-4 shadow-2xl font-mono text-[11px]"
              style={{
                clipPath:
                  'polygon(0 0,100% 0,100% calc(100% - 12px),calc(100% - 8px) calc(100% - 4px),calc(100% - 16px) 100%,calc(100% - 24px) calc(100% - 4px),calc(100% - 32px) 100%,calc(100% - 40px) calc(100% - 4px),calc(100% - 48px) 100%,calc(100% - 56px) calc(100% - 4px),calc(100% - 64px) 100%,calc(100% - 72px) calc(100% - 4px),calc(100% - 80px) 100%,calc(100% - 88px) calc(100% - 4px),calc(100% - 96px) 100%,calc(100% - 104px) calc(100% - 4px),calc(100% - 112px) 100%,calc(100% - 120px) calc(100% - 4px),calc(100% - 128px) 100%,calc(100% - 136px) calc(100% - 4px),calc(100% - 144px) 100%,calc(100% - 152px) calc(100% - 4px),calc(100% - 160px) 100%,calc(100% - 168px) calc(100% - 4px),calc(100% - 176px) 100%,calc(100% - 184px) calc(100% - 4px),calc(100% - 192px) 100%,calc(100% - 200px) calc(100% - 4px),calc(100% - 208px) 100%,calc(100% - 216px) calc(100% - 4px),calc(100% - 224px) 100%,calc(100% - 232px) calc(100% - 4px),0 100%)',
              }}
            >
              <div className="text-center font-bold text-sm">
                FBT RETAIL
              </div>
              <div className="text-center opacity-60 text-[9px] mt-0.5">
                Bill #DM-2026-{String(Math.floor(Math.random() * 9000) + 1000)}
              </div>
              <div className="border-t border-dashed border-midnight/30 my-2" />
              {cart.map((c) => (
                <div key={c.sku} className="flex justify-between">
                  <span className="truncate">{c.name}</span>
                  <span>{inr(c.price * c.qty)}</span>
                </div>
              ))}
              <div className="border-t border-dashed border-midnight/30 my-2" />
              <div className="flex justify-between font-bold">
                <span>TOTAL</span>
                <span>{inr(Math.round(total))}</span>
              </div>
              <div className="text-center opacity-50 mt-2 text-[9px]">
                Thank you — visit again!
              </div>
            </motion.div>
            <div className="mt-4 text-xs text-ivory/70">
              Printing bill…
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
