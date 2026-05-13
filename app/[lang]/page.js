import Link from 'next/link';
const Page = ({ params }) => {
  const lang = params.lang === 'hi' ? 'Hindi' : 'Marathi';
  const phrase = params.lang === 'hi' ? 'हिन्दी में जल्द ही आ रहा है' : 'मराठीमध्ये लवकरच येत आहे';
  return (
    <div className="min-h-[80vh] pt-40 pb-24">
      <div className="container max-w-2xl text-center">
        <div className="font-deva text-saffron text-3xl">ॐ</div>
        <div className="mt-2 text-[11px] uppercase tracking-[0.3em] text-saffron-600">Language</div>
        <h1 className="mt-4 font-serif text-5xl md:text-6xl text-ink">{lang}</h1>
        <p className="mt-4 font-deva text-2xl text-ink">{phrase}</p>
        <p className="mt-6 text-ink-500">The {lang} edition of the MJKYP Digital Sanctuary is being lovingly prepared. The route is ready — the words are forming. Until then, please continue in English.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="rounded-full bg-saffron text-cream-50 px-6 py-3">Continue in English</Link>
          <Link href="/contact" className="rounded-full border border-saffron/30 text-ink px-6 py-3 hover:bg-saffron/5">Help us translate</Link>
        </div>
      </div>
    </div>
  );
};
export default Page;
