'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { NAV, SITE } from '@/lib/content';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(null);
  const [lang, setLang] = useState('EN');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'py-2' : 'py-4'}`}>
      <div className="container">
        <nav className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all duration-500 ${scrolled ? 'glass-warm shadow-[0_20px_60px_-30px_rgba(210,57,26,0.45)]' : 'bg-transparent'}`}>
          <Link href="/" className="flex items-center gap-3 group">
            <span className="relative grid place-items-center w-11 h-11 rounded-full overflow-hidden ring-1 ring-saffron/30 shadow-[0_8px_24px_-6px_rgba(210,57,26,0.5)]">
              <span className="absolute inset-0 rounded-full animate-glow-pulse bg-gold/40 blur-md -z-10" />
              <Image src={SITE.logo} alt="Himalayan Kriya Yogi Abhijitnath" width={44} height={44} className="object-cover" />
            </span>
            <div className="leading-tight">
              <div className="font-serif text-lg tracking-tight text-ink">{SITE.name}</div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-saffron/80"></div>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
            {NAV.map((n) => (
              <li key={n.label} className="relative" onMouseEnter={() => setHovered(n.mega ? n.label : null)}>
                <Link href={n.href} className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-ink-700 hover:text-saffron transition-colors">
                  {n.label}
                  {n.mega && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                </Link>
                <AnimatePresence>
                  {n.mega && hovered === n.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 mt-2 w-[380px] rounded-2xl border border-saffron/20 bg-cream-50/95 backdrop-blur-xl shadow-2xl p-4 grid grid-cols-2 gap-3"
                    >
                      {n.columns.map((col) => (
                        <div key={col.title}>
                          <div className="text-[10px] uppercase tracking-[0.2em] text-saffron mb-2">{col.title}</div>
                          <ul className="space-y-0.5">
                            {col.items.map((it) => (
                              <li key={it.href}>
                                <Link href={it.href} className="group block rounded-lg px-2 py-1.5 hover:bg-saffron/5">
                                  <div className="font-serif text-sm text-ink group-hover:text-saffron transition-colors">{it.label}</div>
                                  {it.hint && <div className="text-xs text-ink-500">{it.hint}</div>}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-2">
            <button onClick={() => setLang(l => l === 'EN' ? 'HI' : l === 'HI' ? 'MR' : 'EN')} className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-saffron/25 text-xs text-ink-700 hover:bg-saffron/5">
              <Globe className="w-3.5 h-3.5" /> {lang}
            </button>
            <a href="https://www.youtube.com/@KriyaYogiAbhijitnath/streams" target="_blank" rel="noreferrer" className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-saffron to-saffron-600 text-white text-sm px-4 py-2 shadow-[0_10px_30px_-10px_rgba(210,57,26,0.7)] hover:opacity-95">Join Satsang</a>
          </div>

          <button className="lg:hidden p-2 rounded-lg text-ink" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] lg:hidden">
            <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 220 }} className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-cream-50 p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-8">
                <div className="font-serif text-xl text-ink">{SITE.name}</div>
                <button onClick={() => setOpen(false)} className="p-2 text-ink"><X /></button>
              </div>
              <ul className="space-y-2">
                {NAV.map((n) => (
                  <li key={n.label} className="border-b border-saffron/10 pb-3">
                    <Link href={n.href} onClick={() => setOpen(false)} className="block font-serif text-2xl text-ink">{n.label}</Link>
                    {n.mega && (
                      <div className="mt-2 grid grid-cols-1 gap-1">
                        {n.columns.flatMap(c => c.items).map(it => (
                          <Link key={it.href} href={it.href} onClick={() => setOpen(false)} className="text-sm text-ink-500 pl-2 py-1">— {it.label}</Link>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <a href="https://www.youtube.com/@KriyaYogiAbhijitnath/streams" target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="mt-8 inline-flex items-center justify-center w-full rounded-full bg-gradient-to-r from-saffron to-saffron-600 text-white px-5 py-3">Join Satsang</a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
