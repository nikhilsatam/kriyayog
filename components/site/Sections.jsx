'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, Play, Quote as QuoteIcon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MISSION, ABHIJITNATH_INTRO, SATURDAY_MEDITATION, PATHS, SATSANGS, QUOTES, TESTIMONIALS, SITE } from '@/lib/content';
import { Reveal, Stagger, Item } from './Reveal';
import { LotusSVG } from './LotusBackground';



export function ReturnToSilence() { 
  return (
    <section className="relative py-28 bg-paper">
      <div className="container max-w-3xl mx-auto text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-saffron/30 bg-cream-50/70 backdrop-blur px-4 py-1.5 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[11px] tracking-[0.24em] uppercase text-ink-500">Live every Saturday / 5:30 PM IST</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-[80px] leading-[0.95] text-ink text-balance">
            Return to the <span className="text-gradient-saffron italic">silence</span><br />
            already breathing you.
          </h1>
          <p className="mt-8 mx-auto max-w-xl text-lg md:text-xl text-ink-500 leading-relaxed">
            A luminous digital sanctuary for Kriya Yoga, satsang and inner awakening in the living presence of Himalayan Kriya Yogi Abhijitnath Dada.
          </p>
          <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
            <a href="https://www.youtube.com/@KriyaYogiAbhijitnath/streams" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-ink text-cream-50 px-7 py-4 text-sm font-medium tracking-wide shadow-[0_20px_50px_-20px_rgba(27,20,16,0.7)] hover:bg-saffron transition-colors">
              Join the Saturday Satsang <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
            <a href="https://mahavatarjyotikriyayogparivar.org/new-sadhak-registration/" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-3 rounded-full px-5 py-3 text-sm text-ink hover:text-saffron">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-cream-50/80 backdrop-blur border border-saffron/30 group-hover:bg-saffron group-hover:border-saffron group-hover:text-white transition-colors">
                <Play className="w-3.5 h-3.5 fill-current" />
              </span>
              Meet Abhijitnath Dada
            </a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {[
              { first: 'Kriya Yoga', second: 'TRANSMISSION' },
              { first: 'Nath', second: 'LINEAGE' },
              { first: 'Inner Stillness', second: 'AWAKENING' },
            ].map(({ first, second }) => (
              <span key={first} className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs">
                <span className="text-ink font-serif text-sm normal-case tracking-normal">{first}</span>
                <span className="text-ink-500 uppercase tracking-[0.15em]">{second}</span>
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function MissionBand() {
  return (
    <section className="relative py-28 bg-paper">
      <div className="container grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Our Mission</span></div>
            <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink leading-[1.05] text-balance">
              Inner Chakra Meditation <em className="text-saffron">for</em> <em className="text-saffron">Universal Peace.</em>
            </h2>
            <p className="mt-6 text-ink-500 text-lg leading-relaxed">
              This living sangha is gathered around the teachings of the Mahavatar Jyotirling Kriya Yoga Parampara. We are a stream of breath, silence and remembrance — not an institution.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <Stagger className="grid gap-4">
            {MISSION.map((m, i) => (
              <Item key={i}>
                <div className="group rounded-2xl border border-saffron/15 bg-cream-50/60 backdrop-blur px-7 py-5 hover:border-saffron/40 hover:bg-cream-50 transition-all hover:-translate-y-0.5">
                  <div className="flex items-start gap-4">
                    <span className="shrink-0 mt-0.5 grid place-items-center w-9 h-9 rounded-full bg-gradient-to-br from-gold to-saffron text-white text-sm font-serif">{i + 1}</span>
                    <p className="font-serif text-xl text-ink leading-relaxed">{m}</p>
                  </div>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

export function AbhijitnathBand() {
  return (
    <section className="relative py-28 overflow-hidden bg-paper">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,207,0,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,240,210,0.35),transparent_60%)]" />
      <div className="container relative grid lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden">
            <Image src={SITE.dadaPortrait} alt="Himalayan Kriya Yogi Abhijitnath Dada" fill className="object-cover object-[60%_30%]" sizes="(min-width: 1024px) 40vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-cream-50">
              <div className="text-[11px] uppercase tracking-[0.3em] text-gold">{ABHIJITNATH_INTRO.pretitle}</div>
              <div className="font-serif text-2xl mt-1">{ABHIJITNATH_INTRO.name}</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="text-[11px] uppercase tracking-[0.3em] text-saffron mb-4">A Guide in the Lineage</div>
          <h2 className="font-serif text-4xl md:text-5xl text-ink leading-tight text-balance">{ABHIJITNATH_INTRO.name}</h2>
          <p className="mt-6 text-lg text-ink-500 leading-relaxed max-w-xl">{ABHIJITNATH_INTRO.purpose}</p>
          <ul className="mt-8 space-y-3">
            {ABHIJITNATH_INTRO.pillars.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-ink">
                <Sparkles className="w-4 h-4 text-saffron mt-1.5 shrink-0" />
                <span className="font-serif text-lg">{p}</span>
              </li>
            ))}
          </ul>
          <Link href="/about/abhijitnath-dada" className="mt-8 inline-flex items-center gap-2 text-saffron hover:text-saffron-600 group">
            Read more about Dada <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
          <p className="mt-8 font-serif italic text-saffron text-xl md:text-2xl">
            Nirbhayta Anushasan Sanghatan Anand, Om Anand Om
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function SaturdayBand() {
  return (
    <section className="relative py-24">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-saffron-600 via-saffron-500 to-saffron-700 p-10 md:p-16 text-cream-50">
            <div className="absolute -top-20 -right-10 w-[500px] h-[500px] rounded-full bg-saffron/30 blur-3xl" />
            <div className="absolute -bottom-32 -left-10 w-[400px] h-[400px] rounded-full bg-gold/20 blur-3xl" />
            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="text-[11px] uppercase tracking-[0.3em] text-gold">{SATURDAY_MEDITATION.kicker}</div>
                <h2 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.05] text-balance">{SATURDAY_MEDITATION.title}</h2>
                <p className="mt-6 max-w-xl text-cream-50/85 text-lg leading-relaxed">{SATURDAY_MEDITATION.body}</p>
                <a href={SATURDAY_MEDITATION.cta.href} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold text-ink px-6 py-3 font-medium hover:bg-cream-50 transition-colors">
                  {SATURDAY_MEDITATION.cta.label} <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
              <div className="lg:col-span-5">
                <Countdown />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function nextSaturday530pmIST() {
  // 5:30pm IST = 12:00 UTC
  const now = new Date();
  const target = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12, 0, 0));
  while (target.getUTCDay() !== 6 || target.getTime() <= now.getTime()) {
    target.setUTCDate(target.getUTCDate() + 1);
  }
  return target;
}

function Countdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const target = nextSaturday530pmIST();
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setT({ d, h, m, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const cells = [['Days', t.d], ['Hours', t.h], ['Min', t.m], ['Sec', t.s]];
  return (
    <div className="grid grid-cols-4 gap-2 md:gap-3">
      {cells.map(([l, v]) => (
        <div key={l} className="rounded-2xl bg-cream-50/10 border border-cream-50/15 backdrop-blur p-4 text-center">
          <div className="font-serif text-4xl md:text-5xl text-gold tabular-nums">{String(v).padStart(2, '0')}</div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-cream-50/60 mt-1">{l}</div>
        </div>
      ))}
    </div>
  );
}

export function PathsGrid() {
  return (
    <section className="py-28 bg-paper">
      <div className="container">
        <Reveal className="max-w-2xl">
          <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Spiritual Paths</span></div>
          <h2 className="mt-6 font-serif text-5xl md:text-6xl text-ink leading-tight">Streams of the one river.</h2>
          <p className="mt-4 text-ink-500">This sangha bows to these living currents and walks alongside them with humility.</p>
        </Reveal>
        <Stagger className="mt-14 grid md:grid-cols-2 gap-6">
          {PATHS.slice(0, 2).map((p) => (
            <Item key={p.slug}>
              <Link href={`/about/${p.slug}`} className="group relative block h-[400px] rounded-3xl overflow-hidden">
                <Image src={p.img} alt={p.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" sizes="(min-width:768px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream-50">
                  <div className="font-deva text-gold text-sm">{p.sanskrit}</div>
                  <div className="font-serif text-2xl mt-1">{p.title}</div>
                  <p className="mt-2 text-sm text-cream-50/75">{p.blurb}</p>
                </div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function SatsangCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI(x => (x + 1) % SATSANGS.length), 6000); return () => clearInterval(id); }, []);
  return (
    <section className="py-28 bg-paper">
      <div className="container">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <Reveal>
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Featured Satsang</span></div>
            <h2 className="mt-4 font-serif text-5xl md:text-6xl text-ink">Sit with us, again and again.</h2>
          </Reveal>
          <div className="flex gap-2">
            {SATSANGS.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)} className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-10 bg-saffron' : 'w-4 bg-saffron/25'}`} aria-label={`Slide ${idx + 1}`} />
            ))}
          </div>
        </div>
        <div className="relative rounded-[2.5rem] overflow-hidden h-[520px]">
          <AnimatePresence mode="wait">
            <motion.div key={SATSANGS[i].id} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
              <Image src={SATSANGS[i].img} alt={SATSANGS[i].title} fill className="object-cover" sizes="100vw" />
              <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
              <div className="relative h-full flex items-end p-10 md:p-16">
                <div className="max-w-2xl text-cream-50">
                  <div className="text-[11px] uppercase tracking-[0.3em] text-gold">{SATSANGS[i].day} · {SATSANGS[i].timing}</div>
                  <h3 className="mt-3 font-serif text-3xl md:text-5xl leading-tight">{SATSANGS[i].title}</h3>
                  <Link href="/events" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold text-ink px-5 py-2.5 text-sm font-medium hover:bg-cream-50">Attend live <ArrowUpRight className="w-4 h-4" /></Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}


export function EventsHighlights() { return null; }

export function QuoteRotator() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI(x => (x + 1) % QUOTES.length), 5500); return () => clearInterval(id); }, []);
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-saffron-600 via-saffron-500 to-saffron-600" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/35 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-cream-50 opacity-[0.06] pointer-events-none">
        <LotusSVG className="w-[420px] h-[420px]" />
      </div>
      <div className="absolute top-4 left-4 text-cream-50 opacity-[0.05] pointer-events-none">
        <LotusSVG className="w-36 h-36" />
      </div>
      <div className="absolute bottom-4 right-4 text-cream-50 opacity-[0.05] pointer-events-none">
        <LotusSVG className="w-36 h-36" />
      </div>
      <div className="container relative text-center max-w-3xl">
        <div className="font-deva text-gold text-5xl opacity-70 mx-auto">ॐ</div>
        <AnimatePresence mode="wait">
          <motion.blockquote key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.9 }} className="mt-8 font-serif italic text-3xl md:text-5xl text-cream-50 leading-[1.2]">
            "{QUOTES[i].text}"
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">— {QUOTES[i].by}</div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute -top-16 -right-16 text-gold opacity-[0.06] pointer-events-none">
        <LotusSVG className="w-72 h-72" />
      </div>
      <div className="container">
        <Reveal className="max-w-2xl mb-14">
          <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Voices from the Sangha</span></div>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-ink">A family of seekers.</h2>
        </Reveal>
        <Stagger className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(t => (
            <Item key={t.name}>
              <figure className="h-full rounded-3xl bg-cream-50 border border-saffron/15 p-8">
                <QuoteIcon className="w-6 h-6 text-saffron/70" />
                <blockquote className="mt-4 font-serif text-xl text-ink leading-snug italic">"{t.text}"</blockquote>
                <figcaption className="mt-6 text-sm text-ink-500"><span className="text-ink font-medium">{t.name}</span> · {t.city}</figcaption>
              </figure>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function CommunityCTA() {
  return (
    <section className="py-24 bg-paper">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-10 md:p-16 text-center">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-gold/40 to-transparent blur-3xl" />
            {/* Lotus corner decorations */}
            <div className="absolute -top-10 -left-10 text-saffron opacity-[0.07] pointer-events-none">
              <LotusSVG className="w-48 h-48" />
            </div>
            <div className="absolute -bottom-10 -right-10 text-gold opacity-[0.07] pointer-events-none">
              <LotusSVG className="w-48 h-48" />
            </div>
            <div className="relative">
              <div className="text-[11px] uppercase tracking-[0.3em] text-saffron">Begin</div>
              <h2 className="mt-4 font-serif text-5xl md:text-7xl text-ink leading-tight text-balance">Your seat in the satsang is already kept</h2>
              <p className="mt-6 max-w-xl mx-auto text-ink-500">Step in as a new sadhak. No prior background. Only sincerity. The breath will quietly do the rest.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/events/new-sadhak-registration" className="rounded-full bg-saffron text-white px-6 py-3 font-medium hover:bg-saffron-600 transition-colors">New Sadhak Registration</Link>
                <Link href="/contact" className="rounded-full border border-ink/20 bg-white text-ink px-6 py-3 hover:bg-cream-50 transition-colors">Reach out on WhatsApp</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
