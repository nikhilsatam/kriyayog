'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Quote as QuoteIcon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MISSION, ABHIJITNATH_INTRO, SATURDAY_MEDITATION, PATHS, SATSANGS, EVENTS, QUOTES, TESTIMONIALS } from '@/lib/content';
import { Reveal, Stagger, Item } from './Reveal';

export function MissionBand() {
  return (
    <section className="relative py-28 bg-paper">
      <div className="container grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Our Mission</span></div>
            <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink leading-[1.05] text-balance">
              A sanctuary <em className="text-saffron">for</em> sincere seekers — not a school <em className="text-saffron">of</em> them.
            </h2>
            <p className="mt-6 text-ink-500 text-lg leading-relaxed">
              MJKYP is the living sangha gathered around the teachings of the Mahavatar Jyotirling Kriya Yoga Parampara. We are a stream of breath, silence and remembrance — not an institution.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <Stagger className="grid sm:grid-cols-2 gap-5">
            {MISSION.map((m, i) => (
              <Item key={i}>
                <div className="group h-full rounded-2xl border border-saffron/15 bg-cream-50/60 backdrop-blur p-6 hover:border-saffron/40 hover:bg-cream-50 transition-all hover:-translate-y-0.5">
                  <div className="flex items-start gap-3">
                    <span className="mt-1 grid place-items-center w-7 h-7 rounded-full bg-gradient-to-br from-gold to-saffron text-white text-xs font-serif">{i + 1}</span>
                    <p className="font-serif text-lg text-ink leading-snug">{m}</p>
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
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream-200/50 to-cream" />
      <div className="container relative grid lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden ring-gold">
            <Image src={ABHIJITNATH_INTRO ? "https://images.unsplash.com/photo-1615260478820-ddc3a5051ff2" : ''} alt="Meditation" fill className="object-cover" sizes="(min-width: 1024px) 40vw, 100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-cream-50">
              <div className="text-[11px] uppercase tracking-[0.3em] text-gold">{ABHIJITNATH_INTRO.pretitle}</div>
              <div className="font-serif text-2xl mt-1">{ABHIJITNATH_INTRO.name}</div>
            </div>
          </div>
          <div className="absolute -top-8 -left-8 w-24 h-24 rounded-full bg-gold/30 blur-2xl animate-glow-pulse" />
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
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink via-saffron-900 to-ink p-10 md:p-16 text-cream-50">
            <div className="absolute -top-20 -right-10 w-[500px] h-[500px] rounded-full bg-saffron/30 blur-3xl" />
            <div className="absolute -bottom-32 -left-10 w-[400px] h-[400px] rounded-full bg-gold/20 blur-3xl" />
            <div className="relative grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="text-[11px] uppercase tracking-[0.3em] text-gold">{SATURDAY_MEDITATION.kicker}</div>
                <h2 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.05] text-balance">{SATURDAY_MEDITATION.title}</h2>
                <p className="mt-6 max-w-xl text-cream-50/85 text-lg leading-relaxed">{SATURDAY_MEDITATION.body}</p>
                <Link href={SATURDAY_MEDITATION.cta.href} className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold text-ink px-6 py-3 font-medium hover:bg-cream-50 transition-colors">
                  {SATURDAY_MEDITATION.cta.label} <ArrowUpRight className="w-4 h-4" />
                </Link>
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

function nextSaturday7pmIST() {
  // 7pm IST = 13:30 UTC
  const now = new Date();
  const target = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 13, 30, 0));
  while (target.getUTCDay() !== 6 || target.getTime() <= now.getTime()) {
    target.setUTCDate(target.getUTCDate() + 1);
  }
  return target;
}

function Countdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const target = nextSaturday7pmIST();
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
    <section className="py-28">
      <div className="container">
        <Reveal className="max-w-2xl">
          <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Spiritual Paths</span></div>
          <h2 className="mt-6 font-serif text-4xl md:text-5xl text-ink leading-tight">Streams of the one river.</h2>
          <p className="mt-4 text-ink-500">The MJKYP sangha bows to these living currents and walks alongside them with humility.</p>
        </Reveal>
        <Stagger className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PATHS.map((p) => (
            <Item key={p.slug}>
              <Link href={`/about/${p.slug}`} className="group relative block h-[420px] rounded-3xl overflow-hidden">
                <Image src={p.img} alt={p.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" sizes="(min-width:1024px) 25vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-cream-50">
                  <div className="font-deva text-gold text-sm">{p.sanskrit}</div>
                  <div className="font-serif text-2xl mt-1">{p.title}</div>
                  <p className="mt-2 text-sm text-cream-50/75 line-clamp-3">{p.blurb}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-gold text-xs uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-opacity">Read <ArrowUpRight className="w-3.5 h-3.5" /></div>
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
    <section className="py-28 bg-gradient-to-b from-cream to-cream-200/40">
      <div className="container">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
          <Reveal>
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Featured Satsang</span></div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-ink">Sit with us, again and again.</h2>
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

export function EventsHighlights() {
  return (
    <section className="py-28">
      <div className="container">
        <Reveal className="flex items-end justify-between flex-wrap gap-4 mb-14">
          <div>
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Events</span></div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl text-ink">Gather, sit, walk together.</h2>
          </div>
          <Link href="/events" className="inline-flex items-center gap-2 text-saffron group">All events <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></Link>
        </Reveal>
        <Stagger className="grid md:grid-cols-2 gap-6">
          {EVENTS.map(e => (
            <Item key={e.slug}>
              <Link href={`/events/${e.slug}`} className="group block h-full rounded-3xl overflow-hidden bg-cream-50 border border-saffron/15 hover:border-saffron/40 hover:shadow-2xl transition-all">
                <div className="relative h-72 overflow-hidden">
                  <Image src={e.img} alt={e.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width:768px) 50vw, 100vw" />
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] bg-cream-50/90 text-saffron px-3 py-1 rounded-full">{e.kind}</span>
                </div>
                <div className="p-7">
                  <div className="text-xs uppercase tracking-[0.2em] text-ink-500">{e.date}</div>
                  <h3 className="mt-2 font-serif text-2xl text-ink group-hover:text-saffron transition-colors">{e.title}</h3>
                  <p className="mt-3 text-ink-500 text-sm leading-relaxed">{e.summary}</p>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-saffron text-sm font-medium">{e.cta} <ArrowUpRight className="w-3.5 h-3.5" /></div>
                </div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function QuoteRotator() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI(x => (x + 1) % QUOTES.length), 5500); return () => clearInterval(id); }, []);
  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-paper-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-saffron/15 blur-3xl" />
      <div className="container relative text-center max-w-3xl">
        <QuoteIcon className="w-10 h-10 text-gold mx-auto opacity-70" />
        <AnimatePresence mode="wait">
          <motion.blockquote key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.9 }} className="mt-8 font-serif italic text-3xl md:text-5xl text-cream-50 leading-[1.2]">
            “{QUOTES[i].text}”
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">— {QUOTES[i].by}</div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="py-28">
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
                <blockquote className="mt-4 font-serif text-xl text-ink leading-snug italic">“{t.text}”</blockquote>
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
    <section className="py-24">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-saffron/20 bg-cream-50 p-10 md:p-16 text-center">
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-b from-gold/30 to-transparent blur-3xl" />
            <div className="relative">
              <div className="text-[11px] uppercase tracking-[0.3em] text-saffron">Begin</div>
              <h2 className="mt-4 font-serif text-4xl md:text-6xl text-ink leading-tight text-balance">Your seat in the sangha is already kept.</h2>
              <p className="mt-5 max-w-xl mx-auto text-ink-500">Step in as a new sadhak. No prior background. Only sincerity. The breath will quietly do the rest.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link href="/events/new-sadhak-registration" className="rounded-full bg-saffron text-cream-50 px-6 py-3 hover:bg-ink transition-colors">New Sadhak Registration</Link>
                <Link href="/contact" className="rounded-full border border-saffron/30 text-ink px-6 py-3 hover:bg-saffron/5">Reach out on WhatsApp</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
