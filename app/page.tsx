'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import localProducts from '../data/products.json';

// --- TYPY ---
type Product = { id: number; name: string; price: number; category: string; images: string[]; description: string; };
type CartItem = Product & { cartId: string; quantity: number };

// --- DANE STATYCZNE ---
const CATEGORIES = ['all', 'New In', 'Outerwear', 'Denim'];

const MARQUEE_ITEMS = [
  'NEW COLLECTION 2026', 'FREE SHIPPING OVER $200', 'ESSENTIALS REDEFINED',
  'TIMELESS DESIGN', 'CRAFTED WITH PURPOSE', 'LIMITED DROPS',
];

const EDITORIAL_SECTIONS = [
  {
    tag: 'NEW IN',
    headline: 'QUIET\nLUXURY',
    sub: 'Where restraint becomes the loudest statement.',
    align: 'left',
    bg: 'bg-neutral-900',
    text: 'text-white',
  },
  {
    tag: 'OUTERWEAR',
    headline: 'BUILT\nFOR RAW\nWEATHER',
    sub: 'Structure that moves with you, not against you.',
    align: 'right',
    bg: 'bg-[#f0ede8]',
    text: 'text-black',
  },
  {
    tag: 'DENIM',
    headline: 'WORN\nIN,\nNOT OUT',
    sub: 'Denim that gets better with every wear.',
    align: 'left',
    bg: 'bg-[#1a1a2e]',
    text: 'text-white',
  },
];

// --- MARQUEE COMPONENT ---
function Marquee({ items }: { items: string[] }) {
  return (
    <div className="overflow-hidden border-y border-black/10 py-4 bg-white">
      <motion.div
        className="flex gap-16 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-[10px] uppercase tracking-[0.5em] opacity-60 flex items-center gap-16">
            {item}
            <span className="text-black/20">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// --- HERO COMPONENT ---
function Hero({ onShop }: { onShop: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden flex items-end pb-20">
      {/* BG – gradient geometryczny zamiast zdjęcia */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 via-neutral-200 to-neutral-400" />
        {/* Dekoracyjne kółka */}
        <div className="absolute top-[-10%] right-[-5%] w-[70vw] h-[70vw] rounded-full border border-black/5" />
        <div className="absolute top-[5%] right-[5%] w-[55vw] h-[55vw] rounded-full border border-black/5" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-black/[0.03]" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 px-12 md:px-24 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Lewy blok – tytuł */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[10px] uppercase tracking-[0.5em] opacity-40 mb-6"
            >
              Spring / Summer 2026
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-[12vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter"
            >
              ESSEN<br />TIALS
            </motion.h2>
          </div>

          {/* Prawy blok – CTA + metryki */}
          <div className="flex flex-col items-start md:items-end gap-8">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="max-w-[260px] text-[12px] leading-[1.9] opacity-50 md:text-right"
            >
              Clothing stripped of everything unnecessary. Only what endures.
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              onClick={onShop}
              className="group flex items-center gap-4 border border-black px-12 py-5 uppercase text-[10px] tracking-[0.4em] hover:bg-black hover:text-white transition-all duration-300"
            >
              Shop Collection
              <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
            </motion.button>

            {/* Metryki */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex gap-10"
            >
              {[['120+', 'Pieces'], ['3', 'Collections'], ['Since 2019', '']].map(([val, label]) => (
                <div key={val} className="text-right">
                  <p className="text-[22px] font-black leading-none tracking-tighter">{val}</p>
                  {label && <p className="text-[9px] uppercase tracking-[0.3em] opacity-40 mt-1">{label}</p>}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-black/30"
        />
        <span className="text-[8px] uppercase tracking-[0.4em] opacity-30">Scroll</span>
      </motion.div>
    </section>
  );
}

// --- EDITORIAL STRIP ---
function EditorialStrip({ onShop }: { onShop: () => void }) {
  return (
    <section className="grid md:grid-cols-3 min-h-[85vh]">
      {EDITORIAL_SECTIONS.map((sec, i) => (
        <motion.div
          key={sec.tag}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          onClick={onShop}
          className={`${sec.bg} ${sec.text} p-12 flex flex-col justify-between cursor-pointer group min-h-[400px]`}
        >
          <p className={`text-[9px] uppercase tracking-[0.5em] ${sec.text === 'text-white' ? 'opacity-40' : 'opacity-40'}`}>{sec.tag}</p>
          <div>
            <h3 className="text-[42px] md:text-[36px] lg:text-[48px] font-black leading-[0.85] tracking-tighter whitespace-pre-line mb-6 group-hover:opacity-70 transition-opacity">
              {sec.headline}
            </h3>
            <p className={`text-[11px] leading-[1.8] max-w-[220px] ${sec.text === 'text-white' ? 'opacity-50' : 'opacity-50'} ${sec.align === 'right' ? 'ml-auto text-right' : ''}`}>
              {sec.sub}
            </p>
          </div>
          <div className={`flex items-center gap-3 text-[9px] uppercase tracking-[0.4em] ${sec.text === 'text-white' ? 'opacity-50' : 'opacity-50'} group-hover:opacity-100 group-hover:gap-5 transition-all`}>
            <span>Explore</span>
            <span>→</span>
          </div>
        </motion.div>
      ))}
    </section>
  );
}

// --- FEATURED PRODUCTS (pierwsze 4) ---
function FeaturedProducts({ products, onProduct }: { products: Product[]; onProduct: (p: Product) => void }) {
  const featured = products.slice(0, 4);
  return (
    <section className="px-12 md:px-24 py-32">
      <div className="flex justify-between items-end mb-16">
        <div>
          <p className="text-[9px] uppercase tracking-[0.5em] opacity-40 mb-3">Handpicked</p>
          <h3 className="text-[40px] font-black tracking-tighter leading-none">SELECTED PIECES</h3>
        </div>
        <button onClick={() => onProduct(featured[0])} className="text-[10px] uppercase tracking-[0.3em] opacity-40 hover:opacity-100 transition-opacity hidden md:block">
          View all →
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-16">
        {featured.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="cursor-pointer group"
            onClick={() => onProduct(p)}
          >
            <div className="aspect-[3/4] bg-neutral-200 mb-5 overflow-hidden relative">
              <img
                src={p.images[0]}
                alt={p.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {i === 0 && (
                <div className="absolute top-4 left-4 bg-black text-white text-[8px] uppercase tracking-[0.3em] px-3 py-1">
                  New
                </div>
              )}
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] mb-1">{p.name}</p>
            <p className="text-[10px] opacity-40">${p.price.toFixed(2)}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// --- FULL-WIDTH STATEMENT BANNER ---
function StatementBanner({ onShop }: { onShop: () => void }) {
  return (
    <section className="relative overflow-hidden bg-black text-white py-40 px-12 md:px-24 flex flex-col md:flex-row items-center justify-between gap-12">
      {/* Dekoracja – duży napis w tle */}
      <span className="absolute right-[-2%] top-1/2 -translate-y-1/2 text-[22vw] font-black opacity-[0.04] leading-none select-none pointer-events-none">
        S26
      </span>

      <div className="relative z-10">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-[10px] uppercase tracking-[0.5em] opacity-40 mb-6"
        >
          The philosophy
        </motion.p>
        <motion.h3
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[56px] md:text-[72px] font-black tracking-tighter leading-[0.85]"
        >
          LESS.<br />ALWAYS<br />LESS.
        </motion.h3>
      </div>

      <div className="relative z-10 flex flex-col gap-8 max-w-sm">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[13px] leading-[2] opacity-50"
        >
          We don't follow trends. We follow the timeless. Every piece is considered — designed to outlast the season that births it.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          onClick={onShop}
          className="self-start border border-white/30 px-10 py-5 text-[10px] uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all"
        >
          Shop the edit
        </motion.button>
      </div>
    </section>
  );
}

// --- NEWSLETTER ---
function Newsletter() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <section className="py-32 px-12 md:px-24 border-t border-black/10">
      <div className="max-w-2xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[9px] uppercase tracking-[0.5em] opacity-40 mb-4"
        >
          Stay in the loop
        </motion.p>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[36px] font-black tracking-tighter mb-4"
        >
          EARLY ACCESS.<br />ALWAYS.
        </motion.h3>
        <p className="text-[12px] opacity-40 mb-12 leading-relaxed">
          New drops. Limited pieces. No noise.
        </p>

        {!sent ? (
          <div className="flex border border-black/20 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-6 py-4 text-[11px] outline-none bg-transparent placeholder:opacity-30 tracking-wider"
            />
            <button
              onClick={() => { if (email) setSent(true); }}
              className="px-8 py-4 bg-black text-white text-[9px] uppercase tracking-[0.3em] hover:bg-neutral-800 transition-all"
            >
              Join
            </button>
          </div>
        ) : (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] uppercase tracking-[0.4em] opacity-60"
          >
            ✦ You're in. Watch for the drop.
          </motion.p>
        )}
      </div>
    </section>
  );
}

// --- FOOTER ---
function Footer({ onShop }: { onShop: () => void }) {
  return (
    <footer className="border-t border-black/10 px-12 md:px-24 py-16 flex flex-col md:flex-row justify-between gap-12 text-[10px] uppercase tracking-[0.3em] opacity-40">
      <span>© 2026 Zara_Pro — All rights reserved</span>
      <div className="flex gap-10">
        <button onClick={onShop} className="hover:opacity-100 transition-opacity">Shop</button>
        <span className="cursor-pointer hover:opacity-100 transition-opacity">Privacy</span>
        <span className="cursor-pointer hover:opacity-100 transition-opacity">Terms</span>
        <span className="cursor-pointer hover:opacity-100 transition-opacity">IG</span>
      </div>
    </footer>
  );
}

// --- GŁÓWNY KOMPONENT ---
export default function ZaraStorePro() {
  const [view, setView] = useState<'home' | 'shop' | 'product' | 'cart'>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const formatted = (localProducts as any[]).map(p => ({
      ...p,
      price: typeof p.price === 'string' ? parseFloat(p.price.replace(/[^0-9.]/g, '')) : p.price,
      images: p.images || [p.thumbnail],
      category: p.category || 'New In',
    }));
    setProducts(formatted);
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => [...prev, { ...product, cartId: Math.random().toString(36).substr(2, 9), quantity: 1 }]);
    setNotification(`Added ${product.name} to bag`);
    setTimeout(() => setNotification(null), 2500);
  };

  const removeFromCart = (cartId: string) => setCart(prev => prev.filter(i => i.cartId !== cartId));
  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + item.price, 0), [cart]);

  const openProduct = (p: Product) => { setSelectedProduct(p); setView('product'); };
  const goShop = () => setView('shop');

  return (
    <div className="bg-[#fcfcfc] text-black min-h-screen font-sans selection:bg-black selection:text-white">

      {/* ── NAV ── */}
      <nav className="fixed top-0 w-full z-[100] px-12 py-8 flex justify-between items-center mix-blend-difference text-white">
        <h1 onClick={() => setView('home')} className="text-2xl font-black cursor-pointer tracking-tighter">ZARA_PRO</h1>
        <div className="flex gap-12 text-[10px] uppercase tracking-[0.4em]">
          <span onClick={goShop} className="cursor-pointer hover:opacity-50 transition-opacity">Collection</span>
          <span onClick={() => setView('cart')} className="cursor-pointer hover:opacity-50 transition-opacity">
            Bag {cart.length > 0 && `(${cart.length})`}
          </span>
        </div>
      </nav>

      {/* ── NOTIFICATION ── */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            className="fixed top-20 left-10 z-[200] bg-black text-white px-8 py-3 text-[10px] uppercase tracking-[0.3em]"
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ════════════════════════════════
          HOME
      ════════════════════════════════ */}
      {view === 'home' && (
        <main>
          <Hero onShop={goShop} />
          <Marquee items={MARQUEE_ITEMS} />
          <EditorialStrip onShop={goShop} />
          <FeaturedProducts products={products} onProduct={openProduct} />
          <StatementBanner onShop={goShop} />
          <Newsletter />
          <Footer onShop={goShop} />
        </main>
      )}

      {/* ════════════════════════════════
          SHOP
      ════════════════════════════════ */}
      {view === 'shop' && (
        <div className="pt-40 px-12 pb-20">
          <div className="flex gap-12 mb-20 text-[10px] uppercase tracking-[0.4em]">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`transition-opacity ${activeCategory === cat ? 'underline opacity-100' : 'opacity-30 hover:opacity-60'}`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-20">
            {products.filter(p => activeCategory === 'all' || p.category === activeCategory).map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="cursor-pointer group"
                onClick={() => openProduct(p)}
              >
                <div className="aspect-[3/4] bg-neutral-200 mb-5 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <p className="text-[10px] uppercase tracking-[0.2em] mb-1">{p.name}</p>
                <p className="text-[10px] opacity-40">${p.price.toFixed(2)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ════════════════════════════════
          CART
      ════════════════════════════════ */}
      {view === 'cart' && (
        <div className="pt-40 px-20 max-w-3xl mx-auto pb-32">
          <h2 className="text-5xl font-black mb-20 tracking-tighter">YOUR BAG</h2>
          {cart.length === 0 ? (
            <div className="text-center py-32 opacity-30">
              <p className="text-[10px] uppercase tracking-[0.4em] mb-6">Your bag is empty</p>
              <button onClick={goShop} className="border border-black/20 px-10 py-4 text-[10px] uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all">
                Start Shopping
              </button>
            </div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.cartId} className="flex justify-between items-center py-10 border-b border-black/10">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-20 bg-neutral-200 overflow-hidden flex-shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-tight">{item.name}</p>
                      <p className="text-[10px] opacity-40 mt-1">${item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.cartId)} className="text-[10px] underline uppercase opacity-40 hover:opacity-100 transition-opacity">
                    Remove
                  </button>
                </div>
              ))}
              <div className="mt-16 border-t border-black/10 pt-10 flex flex-col items-end gap-6">
                <div className="flex justify-between w-full text-[11px] uppercase tracking-[0.3em] opacity-50">
                  <span>Subtotal</span><span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between w-full text-[11px] uppercase tracking-[0.3em] opacity-50">
                  <span>Shipping</span><span>{cartTotal >= 200 ? 'Free' : '$9.99'}</span>
                </div>
                <div className="flex justify-between w-full border-t border-black/10 pt-6">
                  <p className="text-2xl font-black tracking-tighter">TOTAL</p>
                  <p className="text-2xl font-black tracking-tighter">${(cartTotal < 200 ? cartTotal + 9.99 : cartTotal).toFixed(2)}</p>
                </div>
                <button className="bg-black text-white px-20 py-6 text-[10px] uppercase tracking-[0.4em] hover:bg-neutral-800 transition-all w-full">
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ════════════════════════════════
          PRODUCT
      ════════════════════════════════ */}
      {view === 'product' && selectedProduct && (
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen pt-40 px-12 md:px-24 pb-20 flex flex-col md:flex-row items-start gap-20"
        >
          <div className="w-full md:w-1/2 h-[80vh] bg-neutral-200 overflow-hidden sticky top-32">
            <img src={selectedProduct.images[0]} alt={selectedProduct.name} className="w-full h-full object-cover" />
          </div>
          <div className="w-full md:w-5/12 pt-4">
            <p className="text-[9px] uppercase tracking-[0.5em] opacity-40 mb-6">{selectedProduct.category}</p>
            <h1 className="text-[52px] md:text-[64px] font-black leading-[0.88] tracking-tighter mb-10">
              {selectedProduct.name}
            </h1>
            <p className="text-[14px] leading-[1.9] opacity-55 mb-12">{selectedProduct.description}</p>

            {/* Szczegóły */}
            <div className="border-t border-b border-black/10 py-6 mb-10 space-y-3">
              <div className="flex justify-between text-[11px] uppercase tracking-[0.3em]">
                <span className="opacity-40">Price</span>
                <span className="font-bold">${selectedProduct.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[11px] uppercase tracking-[0.3em]">
                <span className="opacity-40">Category</span>
                <span>{selectedProduct.category}</span>
              </div>
              <div className="flex justify-between text-[11px] uppercase tracking-[0.3em]">
                <span className="opacity-40">Shipping</span>
                <span>{selectedProduct.price >= 200 ? 'Free' : '$9.99'}</span>
              </div>
            </div>

            <button
              onClick={() => addToCart(selectedProduct)}
              className="w-full bg-black text-white py-7 uppercase text-[10px] tracking-[0.4em] hover:bg-neutral-800 transition-all mb-4"
            >
              Add to Bag
            </button>
            <button
              onClick={goShop}
              className="w-full py-7 border border-black/10 uppercase text-[10px] tracking-[0.4em] hover:border-black transition-all"
            >
              Back to Archive
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
