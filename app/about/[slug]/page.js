import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ABOUT_PAGES } from '@/lib/content';
import { Reveal } from '@/components/site/Reveal';
import SacredGeometry from '@/components/site/SacredGeometry';
import { ArrowLeft } from 'lucide-react';

export function generateStaticParams() {
  return Object.keys(ABOUT_PAGES).map(slug => ({ slug }));
}

const Page = ({ params }) => {
  const data = ABOUT_PAGES[params.slug];
  if (!data) return notFound();
  return (
    <article className="relative">
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image src={data.img} alt={data.title} fill className="object-cover opacity-30" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-cream via-cream/85 to-cream" />
        </div>
        <div className="absolute -right-40 top-10 w-[700px] opacity-30 pointer-events-none">
          <div className="animate-slow-spin"><SacredGeometry className="w-full h-full" /></div>
        </div>
        <div className="container relative">
          <Reveal>
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-saffron mb-8"><ArrowLeft className="w-3.5 h-3.5" /> Home</Link>
            <div className="font-deva text-saffron text-lg">{data.sanskrit}</div>
            <div className="mt-2 text-[11px] uppercase tracking-[0.3em] text-saffron-600">{data.kicker}</div>
            <h1 className="mt-4 font-serif text-5xl md:text-7xl text-ink leading-[1.02] text-balance max-w-4xl">{data.title}</h1>
            <p className="mt-8 max-w-2xl text-xl text-ink-500 leading-relaxed font-serif italic">{data.intro}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-3xl">
          {data.sections.map((s, i) => (
            <Reveal key={i} delay={i * 0.05} className="mb-14">
              <div className="divider-om text-[11px] uppercase tracking-[0.3em] mb-5"><span>0{i + 1}</span></div>
              <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">{s.heading}</h2>
              <p className="mt-5 text-lg text-ink-500 leading-relaxed whitespace-pre-line">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="rounded-3xl bg-cream-50 border border-saffron/20 p-10 md:p-14 text-center">
            <div className="font-deva text-saffron text-2xl">ॐ</div>
            <p className="mt-4 font-serif italic text-2xl text-ink max-w-2xl mx-auto">“The lineage is not behind you — it is within you. Sit. Breathe. Listen.”</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link href="/events" className="rounded-full bg-saffron text-cream-50 px-6 py-3">Join the Saturday Satsang</Link>
              <Link href="/for-sadhak" className="rounded-full border border-saffron/30 text-ink px-6 py-3 hover:bg-saffron/5">For Sadhak →</Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

export default Page;
