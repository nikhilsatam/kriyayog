import Image from 'next/image';
import Link from 'next/link';
import { ARTICLES } from '@/lib/content';
import { Reveal, Stagger, Item } from '@/components/site/Reveal';
import { ArrowUpRight, Clock } from 'lucide-react';

const Page = () => {
  const [featured, ...rest] = ARTICLES;
  const categories = ['All', ...Array.from(new Set(ARTICLES.map(a => a.category)))];
  return (
    <div>
      <section className="pt-36 pb-10">
        <div className="container">
          <Reveal className="max-w-3xl">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Blog</span></div>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl text-ink leading-[1.02]">Reflections from the sangha.</h1>
          </Reveal>
        </div>
      </section>
      <section className="pb-14">
        <div className="container">
          <Link href={`/blog/${featured.slug}`} className="group grid lg:grid-cols-12 gap-8 items-center rounded-[2rem] overflow-hidden bg-cream-50 border border-saffron/15 hover:border-saffron/40 transition-all">
            <div className="relative lg:col-span-7 h-[440px]">
              <Image src={featured.img} alt={featured.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="60vw" />
            </div>
            <div className="lg:col-span-5 p-10 pr-12">
              <div className="text-[11px] uppercase tracking-[0.3em] text-saffron">{featured.category} · Featured</div>
              <h2 className="mt-3 font-serif text-3xl md:text-4xl text-ink leading-tight">{featured.title}</h2>
              <p className="mt-4 text-ink-500">{featured.excerpt}</p>
              <div className="mt-6 inline-flex items-center gap-2 text-saffron text-sm">Read <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></div>
            </div>
          </Link>
        </div>
      </section>
      <section className="pb-28">
        <div className="container">
          <div className="flex gap-2 mb-10 overflow-x-auto scroll-hide">
            {categories.map(c => <span key={c} className="shrink-0 px-4 h-10 inline-flex items-center rounded-full bg-cream-50 border border-saffron/20 text-sm text-ink">{c}</span>)}
          </div>
          <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map(a => (
              <Item key={a.slug}>
                <Link href={`/blog/${a.slug}`} className="group block h-full rounded-3xl overflow-hidden bg-cream-50 border border-saffron/15 hover:border-saffron/40 transition-all">
                  <div className="relative h-56">
                    <Image src={a.img} alt={a.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width:1024px) 33vw, 50vw" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.25em] text-ink-500">
                      <span className="text-saffron">{a.category}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="w-3 h-3" />{a.readMin} min</span>
                    </div>
                    <h3 className="mt-3 font-serif text-xl text-ink group-hover:text-saffron leading-snug">{a.title}</h3>
                    <p className="mt-2 text-sm text-ink-500 line-clamp-2">{a.excerpt}</p>
                  </div>
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
};

export default Page;
