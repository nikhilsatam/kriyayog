'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { KNOWLEDGE_SECTIONS } from '@/lib/content';
import { Reveal } from '@/components/site/Reveal';
import { Search } from 'lucide-react';

const Page = () => {
  const [q, setQ] = useState('');
  const [active, setActive] = useState('all');

  const sections = useMemo(() => {
    const ql = q.toLowerCase().trim();
    return KNOWLEDGE_SECTIONS
      .filter(s => active === 'all' || s.id === active)
      .map(s => ({
        ...s,
        items: ql ? s.items.filter(it => it.q.toLowerCase().includes(ql) || it.a.toLowerCase().includes(ql)) : s.items
      }))
      .filter(s => s.items.length);
  }, [q, active]);

  return (
    <div>
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cream-200/50 to-cream" />
        <div className="container relative">
          <Reveal className="max-w-3xl">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>For the Sadhak</span></div>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl text-ink leading-[1.02]">A quiet library for sincere seekers.</h1>
            <p className="mt-6 text-lg text-ink-500 max-w-2xl">Practice notes, mantras, glossary, poems, Q&amp;A, and reflections from the sangha — gathered as companions for your sadhana.</p>
          </Reveal>
          <div className="mt-10 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink-500" />
              <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search the library — mantra, glossary, Q&amp;A…" className="pl-11 h-12 rounded-full bg-cream-50 border-saffron/25" />
            </div>
            <div className="flex gap-2 overflow-x-auto scroll-hide">
              <Chip active={active === 'all'} onClick={() => setActive('all')}>All</Chip>
              {KNOWLEDGE_SECTIONS.map(s => (
                <Chip key={s.id} active={active === s.id} onClick={() => setActive(s.id)}>{s.title}</Chip>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-28">
        <div className="container grid lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-3 lg:sticky lg:top-28 self-start hidden lg:block">
            <div className="text-xs uppercase tracking-[0.25em] text-saffron mb-4">On this page</div>
            <ul className="space-y-2">
              {KNOWLEDGE_SECTIONS.map(s => (
                <li key={s.id}><a href={`#${s.id}`} className="text-ink-500 hover:text-saffron text-sm flex items-center gap-2"><span className="inline-block w-1 h-1 rounded-full bg-saffron/60" /> {s.title}</a></li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl bg-cream-50 border border-saffron/15 p-5">
              <div className="font-serif text-lg">New to the path?</div>
              <p className="text-sm text-ink-500 mt-2">Start with New Sadhak Registration.</p>
              <Link href="/events/new-sadhak-registration" className="mt-4 inline-flex text-saffron text-sm">Begin →</Link>
            </div>
          </aside>
          <div className="lg:col-span-9 space-y-16">
            {sections.length === 0 && (
              <div className="text-center text-ink-500 py-20">No entries match “{q}”. Try another word.</div>
            )}
            {sections.map(s => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <Reveal>
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="font-serif text-saffron text-3xl tabular-nums">0{KNOWLEDGE_SECTIONS.findIndex(x => x.id === s.id) + 1}</span>
                    <h2 className="font-serif text-3xl md:text-4xl text-ink">{s.title}</h2>
                  </div>
                  <Accordion type="single" collapsible className="rounded-2xl bg-cream-50 border border-saffron/15 px-5">
                    {s.items.map((it, i) => (
                      <AccordionItem key={i} value={`${s.id}-${i}`} className="border-saffron/10">
                        <AccordionTrigger className="text-left font-serif text-lg text-ink hover:text-saffron py-5">{it.q}</AccordionTrigger>
                        <AccordionContent className="text-ink-500 text-base leading-relaxed pb-5">{it.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </Reveal>
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

function Chip({ children, active, ...props }) {
  return <button {...props} className={`shrink-0 whitespace-nowrap px-4 h-12 rounded-full text-sm border transition-colors ${active ? 'bg-saffron text-cream-50 border-saffron' : 'bg-cream-50 border-saffron/25 text-ink hover:bg-saffron/5'}`}>{children}</button>;
}

export default Page;
