import Image from 'next/image';

export default function Hero() {
  return (
    <section className="w-full h-[100svh] min-h-[520px] overflow-hidden bg-paper pt-[var(--navbar-offset)] md:min-h-[640px]">
      <div className="relative h-[calc(100svh-var(--navbar-offset))] min-h-[440px] w-full md:min-h-[544px]">
        <Image
          src="/hero-banner-mobile.png"
          alt="Himalayan Kriya Yogi Abhijitnath Dada — Ancient Wisdom. Direct Experience. Inner Transformation."
          fill
          priority
          className="object-cover object-center md:hidden"
          sizes="100vw"
        />
        <Image
          src="/hero-banner-tablet.png"
          alt="Himalayan Kriya Yogi Abhijitnath Dada — Ancient Wisdom. Direct Experience. Inner Transformation."
          fill
          priority
          className="hidden md:block lg:hidden object-cover object-center"
          sizes="100vw"
        />
        <Image
          src="/hero-banner.png"
          alt="Himalayan Kriya Yogi Abhijitnath Dada — Ancient Wisdom. Direct Experience. Inner Transformation."
          fill
          priority
          className="hidden lg:block object-cover object-center"
          sizes="100vw"
        />
      </div>
    </section>
  );
}
