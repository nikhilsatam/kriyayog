import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EVENTS } from '@/lib/content';
import { Reveal } from '@/components/site/Reveal';
import { ArrowLeft, Calendar, MapPin, MessageCircle } from 'lucide-react';

export function generateStaticParams() { return EVENTS.map(e => ({ slug: e.slug })); }

const Page = ({ params }) => {
  const e = EVENTS.find(x => x.slug === params.slug);
  if (!e) return notFound();
  return (
    <article>
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image src={e.img} alt={e.title} fill className="object-cover opacity-40" priority sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/70 via-cream/85 to-cream" />
        </div>
        <div className="container relative max-w-4xl">
          <Link href="/events" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-saffron mb-8"><ArrowLeft className="w-3.5 h-3.5" /> All events</Link>
          <Reveal>
            <span className="text-[10px] uppercase tracking-[0.3em] bg-saffron/10 text-saffron px-3 py-1 rounded-full">{e.kind}</span>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl text-ink leading-[1.02]">{e.title}</h1>
            <p className="mt-6 text-xl text-ink-500 leading-relaxed font-serif italic max-w-2xl">{e.summary}</p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-ink-500">
              <div className="inline-flex items-center gap-2"><Calendar className="w-4 h-4 text-saffron" /> {e.date}</div>
              <div className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-saffron" /> Online &amp; in-person</div>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="py-16">
        <div className="container grid lg:grid-cols-12 gap-10 max-w-6xl">
          <div className="lg:col-span-8 space-y-8 text-lg text-ink-500 leading-relaxed">
            <p>The {e.title.toLowerCase()} is held in the spirit of the parampara — unhurried, breath-rooted, and offered freely for the inward journey of sincere seekers.</p>
            <p>What to expect: a short opening invocation, guided inner chakra meditation, satsang discourse, and a few minutes of silence dedicated to universal peace. Please come a few minutes early and sit comfortably with a steady spine.</p>
            <p>If this is your first time, you are warmly welcome. There is nothing to prepare — only an open heart.</p>
          </div>
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl bg-cream-50 border border-saffron/20 p-7">
              <div className="font-serif text-xl text-ink">Register interest</div>
              <p className="text-sm text-ink-500 mt-2">A simple intent is enough — a sevak will reach out with details.</p>
              <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 w-full justify-center rounded-full bg-saffron text-cream-50 px-5 py-3"><MessageCircle className="w-4 h-4" /> WhatsApp the sangha</a>
              <Link href="/contact" className="mt-3 inline-flex items-center justify-center w-full rounded-full border border-saffron/30 text-ink px-5 py-3 hover:bg-saffron/5">Contact form</Link>
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
};

export default Page;
