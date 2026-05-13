'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Reveal } from '@/components/site/Reveal';
import { SITE } from '@/lib/content';
import { toast } from 'sonner';
import { MessageCircle, Mail, Phone, MapPin, Heart, Send } from 'lucide-react';

const Page = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '', intent: 'enquiry' });
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error('Network');
      toast.success('Thank you. A sevak will be in touch soon.');
      setForm({ name: '', email: '', message: '', intent: 'enquiry' });
    } catch {
      toast.error('Something went wrong. Please try WhatsApp instead.');
    } finally { setBusy(false); }
  };
  return (
    <div>
      <section className="pt-36 pb-12">
        <div className="container">
          <Reveal className="max-w-3xl">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em]"><span>Contact</span></div>
            <h1 className="mt-6 font-serif text-5xl md:text-7xl text-ink leading-[1.02]">Reach out. We listen.</h1>
            <p className="mt-6 text-lg text-ink-500">A simple message is enough. Whether you are stepping in for the first time or returning after years — you are welcome.</p>
          </Reveal>
        </div>
      </section>
      <section className="pb-28">
        <div className="container grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <form onSubmit={submit} className="rounded-3xl bg-cream-50 border border-saffron/20 p-8 md:p-10 space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-ink-500">Your name</label>
                  <Input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="mt-2 h-12 bg-cream-100 border-saffron/20" placeholder="Sadhak" />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-ink-500">Email</label>
                  <Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required className="mt-2 h-12 bg-cream-100 border-saffron/20" placeholder="you@silence.in" />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-ink-500">I am writing to…</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {['enquiry', 'join sangha', 'satsang', 'volunteer'].map(k => (
                    <button key={k} type="button" onClick={() => setForm({ ...form, intent: k })} className={`px-4 h-10 rounded-full border text-sm capitalize ${form.intent === k ? 'bg-saffron text-cream-50 border-saffron' : 'border-saffron/25 text-ink hover:bg-saffron/5'}`}>{k}</button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-ink-500">Your message</label>
                <Textarea rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required className="mt-2 bg-cream-100 border-saffron/20" placeholder="Share what brings you here. There is no wrong way to begin." />
              </div>
              <Button type="submit" disabled={busy} className="h-12 rounded-full bg-saffron hover:bg-saffron-600 text-cream-50 px-6">{busy ? 'Sending…' : (<><Send className="w-4 h-4 mr-2" /> Send with intent</>)}</Button>
            </form>
          </div>
          <aside className="lg:col-span-5 space-y-5">
            <a href={SITE.contact.whatsapp} target="_blank" rel="noreferrer" className="block rounded-3xl p-7 bg-gradient-to-br from-saffron to-saffron-600 text-cream-50 hover:scale-[1.01] transition-transform">
              <div className="flex items-center gap-3"><MessageCircle className="w-6 h-6" /><div className="font-serif text-xl">WhatsApp the sangha</div></div>
              <div className="mt-2 text-cream-50/80 text-sm">For quickest response — messages are seen by a sevak.</div>
              <div className="mt-3 font-serif text-2xl">{SITE.contact.phoneDisplay}</div>
            </a>
            <div className="rounded-3xl bg-cream-50 border border-saffron/20 p-7">
              <div className="flex items-center gap-3 mb-3"><Heart className="w-5 h-5 text-saffron" /><div className="font-serif text-lg">Volunteer / join seva</div></div>
              <p className="text-sm text-ink-500">If you feel called to offer your time — design, translation, satsang coordination, retreat seva — mention it in your message. Seva is a quiet doorway.</p>
            </div>
            <div className="rounded-3xl bg-cream-50 border border-saffron/20 p-7 grid gap-3 text-sm">
              <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-saffron" />{SITE.contact.email}</div>
              <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-saffron" />{SITE.contact.phoneDisplay}</div>
              <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-saffron" />Sangha gatherings in Pune, Palampur &amp; online worldwide</div>
              <div className="mt-3 rounded-2xl overflow-hidden h-44 bg-gradient-to-br from-saffron/15 to-gold/20 grid place-items-center text-ink-500 text-sm border border-saffron/20">
                Map placeholder · retreat locations
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Page;
