import Image from 'next/image';
import Link from 'next/link';
import { EVENTS } from '@/lib/content';
import { Reveal, Stagger, Item } from '@/components/site/Reveal';
import { ArrowUpRight, Calendar } from 'lucide-react';

const Page = () => {
  return (
    <div>
      <section className="pt-36 pb-12">
        <div className="container">
          <Reveal className="max-w-3xl">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Events</span></div>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl text-ink leading-[1.02]">Satsangs, retreats &amp; sanatan festivals.</h1>
            <p className="mt-6 text-lg text-ink-500">Live gatherings of breath and remembrance — weekly, seasonal, and once-in-a-lifetime.</p>
          </Reveal>
        </div>
      </section>
      <section className="pb-28">
        <div className="container">
          <Stagger className="grid md:grid-cols-2 gap-6">
            {EVENTS.map(e => (
              <Item key={e.slug}>
                <Link href={`/events/${e.slug}`} className="group block rounded-3xl overflow-hidden bg-cream-50 border border-saffron/15 hover:border-saffron/40 hover:shadow-2xl transition-all">
                  <div className="relative h-80">
                    <Image src={e.img} alt={e.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width:768px) 50vw,100vw" />
                    <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] bg-cream-50/90 text-saffron px-3 py-1 rounded-full">{e.kind}</span>
                  </div>
                  <div className="p-8">
                    <div className="text-xs uppercase tracking-[0.2em] text-ink-500 flex items-center gap-2"><Calendar className="w-3.5 h-3.5" />{e.date}</div>
                    <h3 className="mt-2 font-serif text-2xl md:text-3xl text-ink group-hover:text-saffron">{e.title}</h3>
                    <p className="mt-3 text-ink-500">{e.summary}</p>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-saffron text-sm font-medium">Learn more <ArrowUpRight className="w-3.5 h-3.5" /></div>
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
