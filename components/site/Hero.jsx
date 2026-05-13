'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SacredGeometry from './SacredGeometry';
import { SITE } from '@/lib/content';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yPortrait = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const yMist = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] w-full overflow-hidden bg-paper">
      {/* Warm wash */}
      <div className="absolute inset-0 -z-10 bg-paper" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(255,207,0,0.35),transparent_55%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_right,rgba(210,57,26,0.18),transparent_60%)]" />

      {/* Mist */}
      <motion.div style={{ y: yMist }} className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none -z-10">
        <div className="absolute inset-0 animate-mist-drift bg-[radial-gradient(ellipse_at_center,rgba(255,252,246,0.7),transparent_70%)]" />
      </motion.div>

      {/* Sacred geometry behind portrait */}
      <div className="absolute right-[-12%] top-[14%] w-[820px] opacity-40 mix-blend-multiply pointer-events-none">
        <div className="animate-slow-spin"><SacredGeometry className="w-full h-full" /></div>
      </div>

      <div className="relative z-10 container pt-36 md:pt-44 pb-24">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT: text */}
          <motion.div style={{ y: yText, opacity }} className="lg:col-span-7">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15 }}>
              <div className="inline-flex items-center gap-2 rounded-full border border-saffron/30 bg-cream-50/70 backdrop-blur px-4 py-1.5 mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
                <span className="text-[11px] tracking-[0.24em] uppercase text-saffron-600">Live every Saturday · 5:30 PM IST</span>
              </div>
              <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] leading-[0.95] text-ink text-balance">
                Return to the <span className="text-gradient-saffron italic">silence</span><br />
                already breathing you.
              </h1>
              <p className="mt-8 max-w-xl text-lg md:text-xl text-ink-500 leading-relaxed">
                A digital sanctuary for Kriya Yoga, satsang and inner awakening —
                carrying the blessings of Mahavatar Babaji and the parampara of
                <span className="text-ink"> Himalayan Kriya Yogi Abhijitnath Dada</span>.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/events" className="group inline-flex items-center gap-2 rounded-full bg-ink text-cream-50 px-7 py-4 text-sm font-medium tracking-wide shadow-[0_20px_50px_-20px_rgba(27,20,16,0.7)] hover:bg-saffron transition-colors">
                  Join the Saturday Satsang <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link href="/about/abhijitnath-dada" className="group inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm text-ink hover:text-saffron">
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-cream-50/80 backdrop-blur border border-saffron/30 group-hover:bg-saffron group-hover:border-saffron group-hover:text-white transition-colors"><Play className="w-3.5 h-3.5 fill-current" /></span>
                  Meet Abhijitnath Dada
                </Link>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-xs uppercase tracking-[0.2em] text-ink-500">
                <div><span className="text-saffron text-base font-serif normal-case tracking-normal">Kriya Yoga</span> · transmission</div>
                <div><span className="text-saffron text-base font-serif normal-case tracking-normal">Nath</span> · lineage</div>
                <div><span className="text-saffron text-base font-serif normal-case tracking-normal">Varkari</span> · devotion</div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT: portrait composition */}
          <motion.div style={{ y: yPortrait }} className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Glow halo */}
              <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-gold/45 via-saffron/30 to-saffron/10 blur-3xl animate-glow-pulse -z-10" />
              <div className="absolute -inset-[3px] rounded-[2.2rem] bg-gradient-to-br from-gold/70 via-saffron/60 to-saffron/70 -z-10" />
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-[0_30px_80px_-30px_rgba(210,57,26,0.55)]">
                <Image
                  src={SITE.heroImage}
                  alt="Himalayan Kriya Yogi Abhijitnath Dada with Mahavatar Babaji"
                  fill
                  priority
                  className="object-cover object-[50%_30%]"
                  sizes="(min-width:1024px) 40vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-cream-50">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-gold/90">In the lineage of</div>
                  <div className="font-serif text-xl md:text-2xl mt-1 leading-tight">Mahavatar Babaji · Abhijitnath Dada</div>
                </div>
                <div className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-cream-50/85 backdrop-blur px-3 py-1.5 border border-saffron/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
                  <span className="text-[10px] uppercase tracking-[0.22em] text-saffron-600 font-medium">Live Satsang</span>
                </div>
              </div>
              {/* Floating Lotus accent (right side) */}
              <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-cream-50 border border-saffron/20 shadow-2xl grid place-items-center rotate-[8deg]">
                <svg viewBox="0 0 64 64" className="w-16 h-16" aria-hidden="true">
                  <defs>
                    <linearGradient id="lotusGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFCF00" />
                      <stop offset="100%" stopColor="#d2391a" />
                    </linearGradient>
                  </defs>
                  <g fill="url(#lotusGrad)" stroke="#d2391a" strokeWidth="0.8" strokeLinejoin="round">
                    {/* outer petals */}
                    <path d="M32 56 C 14 50 6 36 8 22 C 18 28 26 36 32 48 Z" opacity="0.55" />
                    <path d="M32 56 C 50 50 58 36 56 22 C 46 28 38 36 32 48 Z" opacity="0.55" />
                    {/* mid petals */}
                    <path d="M32 54 C 20 48 14 36 16 24 C 24 30 30 38 32 48 Z" opacity="0.78" />
                    <path d="M32 54 C 44 48 50 36 48 24 C 40 30 34 38 32 48 Z" opacity="0.78" />
                    {/* center petal */}
                    <path d="M32 52 C 28 44 28 32 32 18 C 36 32 36 44 32 52 Z" />
                  </g>
                  <ellipse cx="32" cy="52" rx="14" ry="2" fill="#d2391a" opacity="0.25" />
                </svg>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-500 pointer-events-none">
        <div className="font-deva text-xl text-saffron">ॐ</div>
        <div className="h-12 w-px bg-gradient-to-b from-saffron to-transparent" />
        <div className="text-[10px] uppercase tracking-[0.3em]">Scroll</div>
      </motion.div>
    </section>
  );
}
