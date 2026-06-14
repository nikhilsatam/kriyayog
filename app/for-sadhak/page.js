import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/site/Reveal';
import SacredGeometry from '@/components/site/SacredGeometry';
import { ArrowLeft } from 'lucide-react';

const BENEFITS = [
  {
    title: 'Calms the Mind',
    body: 'Quiets the mind and removes negative thoughts amidst the hustle and responsibilities of material life.',
  },
  {
    title: 'Develops Wisdom',
    body: 'The thoughts of saints and wise people create wisdom, making it easier to take right decisions during worldly confusion and difficult situations.',
  },
  {
    title: 'Protects from Vices',
    body: 'Good company protects us from anger, greed, and ego, and strengthens human values from the inside out.',
  },
  {
    title: 'Inspires Selfless Duty',
    body: 'It inspires us to fulfil our responsibilities towards family and society with dedication and selflessness.',
  },
];

const GURU_PILLARS = [
  { title: 'Discernment', body: 'The Guru teaches us to distinguish between truth and untruth.' },
  { title: 'Guidance', body: 'Just as a skilled boatman guides a boat safely to the shore, the Guru leads us out of worldly attachments onto the path of God-realisation.' },
  { title: 'Nourishment for the Soul', body: 'The company of good people is like food for the soul. Regular Satsang removes mental flaws, spreads positive thoughts, and increases focus.' },
  { title: 'A Shield in Difficulties', body: "When the mind wanders during life's hardships, the Guru's knowledge acts as a shield, clearing all worldly and spiritual doubts." },
  { title: 'Dissolving the Ego', body: "Faith and dedication toward the Guru eliminate the disciple's ego, making devotion selfless, stable, and true." },
];

const FAMILY_IMPACTS = [
  { title: 'Peaceful Atmosphere', body: 'The thoughts and behaviour of the person who joins Satsang become calm and positive, reducing household conflicts and creating harmony.' },
  { title: 'Passing on Values', body: 'Good values such as respect for elders, truthfulness, and patience reach other family members — especially children — naturally.' },
  { title: 'Strength in Challenges', body: "Spiritual knowledge gives strength to face life's challenges. When one family member remains stress-free, the anxiety of others also decreases." },
  { title: 'Inspiration to Others', body: "Seeing one person's pure lifestyle and virtuous conduct, other family members are naturally inspired toward a more conscious life." },
];

export default function ForSadhakPage() {
  return (
    <article className="relative">

      {/* ── Hero ── */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="https://images.unsplash.com/photo-1607551848581-7ee851bf978b"
            alt="For Sadhak"
            fill
            className="object-cover opacity-20"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/90 to-cream" />
        </div>
        <div className="absolute -right-40 top-10 w-[700px] opacity-25 pointer-events-none">
          <div className="animate-slow-spin">
            <SacredGeometry className="w-full h-full" />
          </div>
        </div>
        <div className="container relative">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-ink-500 hover:text-saffron mb-10">
            <ArrowLeft className="w-3.5 h-3.5" /> Home
          </Link>
          <Reveal className="text-center flex flex-col items-center">
            <div className="font-deva text-saffron text-xl">सत्संग</div>
            <div className="mt-2 text-[11px] uppercase tracking-[0.3em] text-saffron-600">Good Company · Spiritual Growth · Inner Peace</div>
            <h1 className="mt-5 font-serif text-5xl md:text-7xl text-ink leading-[1.02] text-balance max-w-4xl">
              For the Sadhak
            </h1>
            <div className="mt-6 h-px w-20 bg-gradient-to-r from-saffron to-gold" />
            <p className="mt-6 max-w-2xl text-xl text-ink-500 leading-relaxed font-serif italic text-justify">
              Satsang — the company of truth — is the most direct path to inner stillness, higher wisdom, and lasting transformation in every dimension of life.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Section 01: Importance of Satsang ── */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <Reveal className="mb-14">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em] mb-5"><span>01</span></div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">The Importance of Satsang in Daily Life</h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed text-justify">
              While worldly responsibilities and work have their own importance, Satsang — being in the company of truth and positive thoughts — is essential for mental peace, good values, and positive energy amidst the chaos of life. In today's fast-paced world, Satsang gives us an opportunity to spend time with ourselves and reduce mental stress. Staying in touch with good people and noble thoughts removes negativity and inspires us to make the right decisions in life.
            </p>
            <p className="mt-4 text-lg text-ink-500 leading-relaxed text-justify">
              Satsang reminds us of our true duties, righteousness, and the spiritual goal of life. It helps us and our families learn human virtues such as patience, kindness, and benevolence.
            </p>
            <blockquote className="mt-8 border-l-4 border-gold pl-6 py-2">
              <p className="font-serif italic text-xl text-ink">"Do not snap the thread of love carelessly."</p>
              <footer className="mt-2 text-sm text-ink-500">— Rahim</footer>
            </blockquote>
            <p className="mt-6 text-lg text-ink-500 leading-relaxed text-justify">
              The thread of good thoughts and company always keeps life strong and joyful. Therefore, taking out some time for Satsang amidst thousands of worldly tasks is a wise and meaningful step.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Section 02: Practical Benefits ── */}
      <section className="py-16 bg-cream-50/60">
        <div className="container">
          <Reveal className="text-center mb-12">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em] mb-5"><span>02</span></div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">Practical Benefits of Satsang</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-ink-500 leading-relaxed">
              Being in the company of truth is a path to freedom from stress, selfishness, and worldly attachments — enabling a person to fulfil their duties more efficiently and with greater joy.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BENEFITS.map((b, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-saffron/15 bg-white p-7 hover:border-saffron/35 hover:shadow-md transition-all">
                  <div className="font-deva text-gold text-2xl mb-3">ॐ</div>
                  <h3 className="font-serif text-xl text-ink font-medium mb-3">{b.title}</h3>
                  <p className="text-ink-500 leading-relaxed">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section 03: Satsang & Mental Health ── */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <Reveal className="mb-14">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em] mb-5"><span>03</span></div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">Satsang and Mental Health</h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed text-justify">
              Satsang and spiritual practices provide mental peace by removing negative thoughts, calming the mind, and developing a positive outlook. They serve as an effective complementary support in reducing the symptoms of stress, anxiety, and depression.
            </p>
            <div className="mt-8 space-y-4">
              {[
                'Listening to good thoughts and the words of saints increases positive energy, which removes negativity and despair.',
                'The meditation and self-reflection taught in Satsang calm the mind and reduce stress significantly.',
                'A balanced and peaceful perspective toward life helps control anxiety and inner nervousness.',
                'Practicing a proper diet, yoga postures, pranayama (breathing exercises), and meditation daily rapidly improves mental health and increases concentration.',
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-xl bg-cream-50/80 border border-saffron/10">
                  <div className="shrink-0 mt-0.5 grid place-items-center w-8 h-8 rounded-full bg-gradient-to-br from-gold to-saffron text-white text-sm font-serif">{i + 1}</div>
                  <p className="text-ink-500 leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-saffron/8 border border-saffron/20 p-6">
              <p className="text-sm text-ink-500 leading-relaxed">
                <strong className="text-ink">Important Note:</strong> Satsang is an excellent medium for mental peace and inner strength, but it should not be considered a substitute for medical treatment. For those suffering from clinical conditions such as depression, bipolar disorder, or severe anxiety, treatment by a professional psychiatrist combined with Satsang is the most effective path.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Section 04: Spiritual Knowledge & The Guru ── */}
      <section className="py-16 bg-cream-50/60">
        <div className="container">
          <Reveal className="text-center mb-12">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em] mb-5"><span>04</span></div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">Spiritual Knowledge and the Role of the Guru</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-ink-500 leading-relaxed">
              Satsang is the primary medium that connects us with ourselves and opens the doors to self-knowledge. The Guru-tattva dispels the darkness of ignorance and fills life with the light of knowledge.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {GURU_PILLARS.map((p, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-saffron/15 bg-white p-7 hover:border-saffron/35 hover:shadow-md transition-all">
                  <div className="font-deva text-gold text-2xl mb-3">ॐ</div>
                  <h3 className="font-serif text-xl text-ink font-medium mb-3">{p.title}</h3>
                  <p className="text-ink-500 leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 max-w-3xl mx-auto">
            <p className="text-lg text-ink-500 leading-relaxed text-center">
              Tulsidas Ji has stated in the Ramcharitmanas that the rewards difficult to attain through rituals, penance, and charity are obtained very easily through the Satsang of saints and sages.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Section 05: Impact on Life ── */}
      <section className="py-16">
        <div className="container max-w-5xl">
          <Reveal className="mb-10">
            <div className="divider-om text-[11px] uppercase tracking-[0.3em] mb-5"><span>05</span></div>
            <h2 className="font-serif text-3xl md:text-4xl text-ink leading-tight">Impact on Personal, Professional, and Family Life</h2>
            <p className="mt-5 text-lg text-ink-500 leading-relaxed text-justify">
              Staying in touch with truth and good people plays a vital role in elevating life at both material and spiritual levels — transforming both a person's perspective and their actions.
            </p>
          </Reveal>

          <Reveal className="mb-10">
            <h3 className="font-serif text-2xl text-ink mb-4">Growth and Success</h3>
            <p className="text-lg text-ink-500 leading-relaxed text-justify">
              The thoughts of saints, scriptures, and great personalities give us knowledge of the true goal of life. Satsang purifies and calms the mind by removing bad habits, desires, and negative thoughts. It gives you the ability to stay calm, positive, and make right decisions even in adverse situations — and inspires us never to adopt shortcuts or unethical paths.
            </p>
            <blockquote className="mt-6 border-l-4 border-gold pl-6 py-2">
              <p className="font-serif italic text-lg text-ink">When a needle moves alone, its only job is to pierce; but as soon as it gets the support of a thread, its job becomes to mend what is torn. This is the impact of good company and Satsang.</p>
            </blockquote>
          </Reveal>

          <Reveal>
            <h3 className="font-serif text-2xl text-ink mb-6">Influence on the Family</h3>
            <p className="text-lg text-ink-500 leading-relaxed text-justify mb-6">
              When even a single member of a family connects with Satsang, its positive impact is felt by the entire family.
            </p>
            <div className="space-y-3">
              {FAMILY_IMPACTS.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-5 rounded-xl bg-cream-50/80 border border-saffron/10">
                  <div className="shrink-0 font-deva text-saffron text-lg mt-0.5">ॐ</div>
                  <div>
                    <p className="font-serif text-ink font-medium">{item.title}</p>
                    <p className="mt-1 text-ink-500 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-lg text-ink-500 leading-relaxed italic">
              As it is often seen, when one person starts going to Satsang, the entire household gradually becomes disciplined and spiritually inclined.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <section className="py-20">
        <div className="container">
          <div className="rounded-3xl bg-cream-50 border border-saffron/20 p-10 md:p-14 text-center">
            <div className="font-deva text-saffron text-2xl">ॐ</div>
            <p className="mt-4 font-serif italic text-2xl text-ink max-w-2xl mx-auto">
              "True world peace can arise only when peace awakens within the individual."
            </p>
            <p className="mt-3 text-sm text-ink-500">— Abhijitnath Dada</p>
            <p className="mt-4 font-serif text-saffron text-lg">Satanmo Aadesh · Om Anand Om</p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <a href="https://www.youtube.com/@KriyaYogiAbhijitnath/streams" target="_blank" rel="noreferrer" className="rounded-full bg-saffron text-cream-50 px-6 py-3 hover:bg-saffron-600 transition-colors">Join the Saturday Satsang</a>
              <Link href="/about/abhijitnath-dada" className="rounded-full border border-saffron/30 text-ink px-6 py-3 hover:bg-saffron/5 transition-colors">About Abhijitnath Dada →</Link>
            </div>
          </div>
        </div>
      </section>

    </article>
  );
}
