import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ABOUT_PAGES } from '@/lib/content';
import { Reveal } from '@/components/site/Reveal';
import SacredGeometry from '@/components/site/SacredGeometry';
import { LotusSVG } from '@/components/site/LotusBackground';
import { ArrowLeft } from 'lucide-react';

export function generateStaticParams() {
  return Object.keys(ABOUT_PAGES).map(slug => ({ slug }));
}

const Page = ({ params }) => {
  const data = ABOUT_PAGES[params.slug];
  if (!data) return notFound();

  return (
    <article className="relative">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 overflow-hidden">

        {/* Blurred background */}
        <div className="absolute inset-0 -z-10">
          <Image src={data.img} alt={data.title} fill className="object-cover opacity-25" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/80 via-cream/90 to-cream" />
        </div>

        {/* Spinning geometry — hidden when portrait is present */}
        {!data.portrait && (
          <div className="absolute -right-40 top-10 w-[700px] opacity-30 pointer-events-none">
            <div className="animate-slow-spin"><SacredGeometry className="w-full h-full" /></div>
          </div>
        )}

        <div className="container relative">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-saffron mb-10">
            <ArrowLeft className="w-3.5 h-3.5" /> Home
          </Link>

          {data.portrait ? (
            /* ── Two-column layout with portrait ── */
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">

              {/* Left — text */}
              <Reveal className="lg:col-span-6 order-2 lg:order-1">
                <div className="font-deva text-saffron text-xl">{data.sanskrit}</div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.3em] text-saffron-600">{data.kicker}</div>
                <h1 className="mt-5 font-serif text-4xl md:text-6xl lg:text-[3.5rem] text-ink leading-[1.05] text-balance">
                  {data.title}
                </h1>
                <div className="mt-6 h-px w-20 bg-gradient-to-r from-saffron to-gold" />
                <p className="mt-6 text-lg md:text-xl text-ink-500 leading-relaxed font-serif italic max-w-xl text-justify">
                  {data.intro}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="https://www.youtube.com/@KriyaYogiAbhijitnath/streams" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-saffron text-cream-50 px-6 py-3 text-sm font-medium hover:bg-saffron-600 transition-colors">
                    Join Saturday Satsang
                  </a>
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-saffron/30 text-ink px-6 py-3 text-sm hover:bg-saffron/5 transition-colors">
                    Connect with us
                  </Link>
                </div>
              </Reveal>

              {/* Right — portrait */}
              <Reveal delay={0.15} className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
                <div className="relative w-full max-w-xs md:max-w-sm lg:max-w-md">

                  {/* Ambient glow layers */}
                  <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-gold/25 via-saffron/15 to-transparent blur-2xl" />
                  <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-saffron/20 to-gold/10 blur-lg" />

                  {/* Portrait frame */}
                  <div className="relative rounded-[2rem] overflow-hidden shadow-[0_30px_80px_-20px_rgba(210,57,26,0.45)] ring-1 ring-saffron/25">
                    <Image
                      src={data.portrait}
                      alt={data.title}
                      width={480}
                      height={620}
                      className="w-full object-cover object-top"
                      priority
                    />
                    {/* Bottom gradient overlay */}
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/60 to-transparent" />
                    {/* Name badge */}
                    <div className="absolute bottom-0 inset-x-0 p-5 text-center">
                      <div className="font-deva text-gold text-lg leading-none">ॐ</div>
                      <div className="mt-1 font-serif text-cream-50 text-sm tracking-wide">{data.title}</div>
                    </div>
                  </div>

                </div>
              </Reveal>
            </div>

          ) : (
            /* ── Single-column layout (all other about pages) ── */
            <Reveal>
              <div className="font-deva text-saffron text-lg">{data.sanskrit}</div>
              <div className="mt-2 text-[11px] uppercase tracking-[0.3em] text-saffron-600">{data.kicker}</div>
              <h1 className="mt-4 font-serif text-5xl md:text-7xl text-ink leading-[1.02] text-balance max-w-4xl">{data.title}</h1>
              <p className="mt-8 max-w-2xl text-xl text-ink-500 leading-relaxed font-serif italic text-justify">{data.intro}</p>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Sections ── */}
      <section className="py-16">
        <div className="container max-w-5xl">
          {data.sections.map((s, i) => (
            <Reveal key={i} delay={i * 0.05} className="mb-14">
              <div className="divider-om text-[11px] uppercase tracking-[0.3em] mb-5"><span>0{i + 1}</span></div>
              <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">{s.heading}</h2>
              <p className="mt-5 text-lg text-ink-500 leading-relaxed whitespace-pre-line text-justify">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="py-20">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-cream-50 border border-saffron/20 p-10 md:p-14 text-center">
            <div className="absolute -top-8 -left-8 text-saffron opacity-[0.07] pointer-events-none">
              <LotusSVG className="w-40 h-40" />
            </div>
            <div className="absolute -bottom-8 -right-8 text-gold opacity-[0.07] pointer-events-none">
              <LotusSVG className="w-40 h-40" />
            </div>
            <div className="font-deva text-saffron text-2xl">ॐ</div>
            <p className="mt-4 font-serif italic text-2xl text-ink max-w-2xl mx-auto">
              "True world peace can arise only when peace awakens within the individual."
            </p>
            <p className="mt-3 text-sm text-ink-500">— Abhijitnath Dada</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a href="https://www.youtube.com/@KriyaYogiAbhijitnath/streams" target="_blank" rel="noreferrer" className="rounded-full bg-saffron text-cream-50 px-6 py-3 hover:bg-saffron-600 transition-colors">Join the Saturday Satsang</a>
              <Link href="/for-sadhak" className="rounded-full border border-saffron/30 text-ink px-6 py-3 hover:bg-saffron/5 transition-colors">For Sadhak →</Link>
            </div>
          </div>
        </div>
      </section>

    </article>
  );
};

export default Page;
