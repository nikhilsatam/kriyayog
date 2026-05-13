'use client';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ARTICLES } from '@/lib/content';
import { ArrowLeft, Clock, ArrowUpRight } from 'lucide-react';

const Page = () => {
  const params = useParams();
  const a = ARTICLES.find(x => x.slug === params.slug);
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setP(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    return () => document.removeEventListener('scroll', onScroll);
  }, []);
  if (!a) return notFound();
  const related = ARTICLES.filter(x => x.slug !== a.slug).slice(0, 3);
  return (
    <article>
      <div className="fixed top-0 left-0 right-0 h-0.5 z-[60] bg-saffron origin-left" style={{ transform: `scaleX(${p / 100})` }} />
      <section className="relative pt-36 pb-12">
        <div className="container max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-saffron mb-8"><ArrowLeft className="w-3.5 h-3.5" /> Back to Blog</Link>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-saffron">
            <span>{a.category}</span><span className="text-ink-300">·</span>
            <span className="inline-flex items-center gap-1 text-ink-500"><Clock className="w-3 h-3" />{a.readMin} min read</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl md:text-6xl text-ink leading-[1.05]">{a.title}</h1>
          <p className="mt-6 text-xl text-ink-500 font-serif italic leading-relaxed">{a.excerpt}</p>
        </div>
      </section>
      <div className="container max-w-5xl">
        <div className="relative h-[420px] md:h-[520px] rounded-[2rem] overflow-hidden">
          <Image src={a.img} alt={a.title} fill className="object-cover" sizes="100vw" priority />
        </div>
      </div>
      <section className="py-14">
        <div className="container max-w-3xl prose-spiritual">
          <p className="text-lg text-ink-500 leading-[1.85] mb-6">A reflection unfolds the way a flower opens — quietly, at its own pace. We sit with this thought, return to the breath, and let the words arrange themselves around what is already known inside us.</p>
          <p className="text-lg text-ink-500 leading-[1.85] mb-6">The lineage does not ask us to believe anything. It asks us to sit, to listen, and to keep showing up. Out of that simple regularity, a kind of inner climate begins to form — patient, attentive, gently undone.</p>
          <blockquote className="my-10 border-l-2 border-saffron pl-6 font-serif italic text-2xl text-ink">“Where the breath becomes prayer, Kriya begins.”</blockquote>
          <p className="text-lg text-ink-500 leading-[1.85] mb-6">Whatever the doorway — Kriya, mantra, devotion, walking — the destination is the same: the still place that was never not here. Welcome home.</p>
        </div>
      </section>
      <section className="py-16 border-t border-saffron/15">
        <div className="container">
          <h3 className="font-serif text-3xl text-ink mb-8">Related reflections</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map(r => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="group block rounded-3xl overflow-hidden bg-cream-50 border border-saffron/15 hover:border-saffron/40">
                <div className="relative h-44"><Image src={r.img} alt={r.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="33vw" /></div>
                <div className="p-6">
                  <div className="text-[11px] uppercase tracking-[0.25em] text-saffron">{r.category}</div>
                  <div className="mt-2 font-serif text-lg text-ink group-hover:text-saffron">{r.title}</div>
                  <div className="mt-3 inline-flex items-center gap-1 text-saffron text-sm">Read <ArrowUpRight className="w-3.5 h-3.5" /></div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
};

export default Page;
