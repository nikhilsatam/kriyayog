'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import SacredGeometry from './SacredGeometry';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const yMist = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] w-full overflow-hidden bg-paper">
      {/* Background image with parallax */}
      <motion.div style={{ y: yBg }} className="absolute inset-0 -top-10">
        <Image
          src="https://images.unsplash.com/photo-1776865279271-d6f3a66934d7"
          alt="Himalayan dawn"
          fill
          priority
          className="object-cover object-center opacity-80"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/30 via-cream/40 to-cream" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,207,0,0.35),transparent_55%)]" />
      </motion.div>

      {/* Mist layer */}
      <motion.div style={{ y: yMist }} className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none">
        <div className="absolute inset-0 animate-mist-drift bg-[radial-gradient(ellipse_at_center,rgba(255,252,246,0.85),transparent_70%)]" />
      </motion.div>

      {/* Sacred geometry */}
      <div className="absolute -right-32 top-1/4 w-[760px] opacity-50 mix-blend-multiply pointer-events-none">
        <div className="animate-slow-spin"><SacredGeometry className="w-full h-full" /></div>
      </div>

      {/* Content */}
      <motion.div style={{ y: yText, opacity }} className="relative z-10 container pt-40 md:pt-48 pb-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-saffron/30 bg-cream-50/60 backdrop-blur px-4 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
            <span className="text-[11px] tracking-[0.24em] uppercase text-saffron-600">Live every Saturday · 5:30 PM IST</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[88px] leading-[0.95] text-ink text-balance">
            Return to the <span className="text-gradient-saffron italic">silence</span><br />
            already breathing you.
          </h1>
          <p className="mt-8 max-w-xl text-lg md:text-xl text-ink-500 leading-relaxed">
            MJKYP is a digital sanctuary for Kriya Yoga, satsang and inner awakening —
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

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-500">
        <div className="font-deva text-xl text-saffron">ॐ</div>
        <div className="h-12 w-px bg-gradient-to-b from-saffron to-transparent" />
        <div className="text-[10px] uppercase tracking-[0.3em]">Scroll</div>
      </motion.div>
    </section>
  );
}
