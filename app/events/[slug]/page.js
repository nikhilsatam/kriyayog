import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EVENTS } from '@/lib/content';
import { Reveal } from '@/components/site/Reveal';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';

export function generateStaticParams() { return EVENTS.map(e => ({ slug: e.slug })); }

const Page = ({ params }) => {
  const e = EVENTS.find(x => x.slug === params.slug);
  if (!e) return notFound();

  return (
    <article>

      {e.banner ? (
        /* ── Full-screen banner hero (for events with a banner image) ── */
        <>
          {/* Banner image — full viewport */}
          <section className="relative w-full h-[100svh] min-h-[600px] overflow-hidden bg-paper">
            <Image
              src={e.banner}
              alt={e.title}
              fill
              priority
              className="object-contain object-center"
              sizes="100vw"
            />
            {/* Subtle top gradient so navbar is readable */}
            <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-transparent" />
            {/* Back link */}
            <div className="absolute top-0 left-0 right-0 pt-24">
              <div className="container">
                <Link href="/events" className="inline-flex items-center gap-2 text-sm text-cream-50/80 hover:text-gold transition-colors">
                  <ArrowLeft className="w-3.5 h-3.5" /> All events
                </Link>
              </div>
            </div>
            {/* Scroll hint */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-cream-50/50 text-[10px] uppercase tracking-widest">
              <div className="w-px h-8 bg-gradient-to-b from-transparent to-cream-50/50 animate-pulse" />
              scroll
            </div>
          </section>

          {/* Text below the banner */}
          <section className="pt-14 pb-6">
            <div className="container max-w-5xl">
              <Reveal>
                <span className="inline-block text-[10px] uppercase tracking-[0.3em] bg-saffron/10 text-saffron px-4 py-1.5 rounded-full border border-saffron/25">
                  {e.kind}
                </span>
                <h1 className="mt-5 font-serif text-5xl md:text-7xl text-ink leading-[1.02] text-balance">
                  {e.title}
                </h1>
                <p className="mt-6 text-xl text-ink-500 leading-relaxed font-serif italic max-w-3xl text-justify">
                  {e.summary}
                </p>
                <div className="mt-7 flex flex-wrap gap-5 text-sm text-ink-500">
                  {e.date && (
                    <div className="inline-flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-saffron" />{e.date}
                    </div>
                  )}
                  {e.location && (
                    <div className="inline-flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-saffron" />{e.location}
                    </div>
                  )}
                </div>
                <div className="mt-8 h-px bg-gradient-to-r from-saffron/30 via-gold/20 to-transparent" />
              </Reveal>
            </div>
          </section>
        </>

      ) : (
        /* ── Standard hero (for events without a banner) ── */
        <section className="relative pt-36 pb-16 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image src={e.img} alt={e.title} fill className="object-cover opacity-35" priority sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-b from-cream/75 via-cream/88 to-cream" />
          </div>
          <div className="container relative max-w-4xl">
            <Link href="/events" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-saffron mb-8">
              <ArrowLeft className="w-3.5 h-3.5" /> All events
            </Link>
            <Reveal>
              <span className="text-[10px] uppercase tracking-[0.3em] bg-saffron/10 text-saffron px-3 py-1.5 rounded-full">{e.kind}</span>
              <h1 className="mt-6 font-serif text-5xl md:text-7xl text-ink leading-[1.02] text-balance">{e.title}</h1>
              <p className="mt-6 text-xl text-ink-500 leading-relaxed font-serif italic max-w-2xl text-justify">{e.summary}</p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-ink-500">
                <div className="inline-flex items-center gap-2"><Calendar className="w-4 h-4 text-saffron" />{e.date}</div>
                {e.location && <div className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-saffron" />{e.location}</div>}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── Content Sections ── */}
      <section className="py-16">
        <div className="container max-w-5xl">
          {e.sections && e.sections.map((s, i) => (
            <Reveal key={i} delay={i * 0.05} className="mb-14">
              <div className="divider-om text-[11px] uppercase tracking-[0.3em] mb-5"><span>0{i + 1}</span></div>
              <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">{s.heading}</h2>
              <p className="mt-5 text-lg text-ink-500 leading-relaxed whitespace-pre-line text-justify">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="py-16">
        <div className="container max-w-3xl">
          <div className="rounded-3xl bg-cream-50 border border-saffron/20 p-10 md:p-14 text-center">
            <div className="font-deva text-saffron text-2xl">ॐ</div>
            <p className="mt-4 font-serif italic text-xl text-ink max-w-xl mx-auto">
              "True world peace can arise only when peace awakens within the individual."
            </p>
            <p className="mt-2 text-sm text-ink-500">— Abhijitnath Dada</p>
            <p className="mt-3 font-serif text-saffron">Om Anand Om</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a href="https://www.youtube.com/@KriyaYogiAbhijitnath/streams" target="_blank" rel="noreferrer" className="rounded-full bg-saffron text-cream-50 px-6 py-3 hover:bg-saffron-600 transition-colors">Join the Saturday Satsang</a>
              <Link href="/events" className="rounded-full border border-saffron/30 text-ink px-6 py-3 hover:bg-saffron/5 transition-colors">← All Events</Link>
            </div>
          </div>
        </div>
      </section>

    </article>
  );
};

export default Page;
