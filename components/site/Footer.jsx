import Link from 'next/link';
import Image from 'next/image';
import { SITE, NAV } from '@/lib/content';
import { Instagram, Youtube, Facebook, MessageCircle, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden bg-paper-dark text-cream-100">
      <div className="absolute -top-32 inset-x-0 h-32 bg-gradient-to-b from-cream to-transparent" />
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-saffron/20 blur-3xl pointer-events-none" />
      <div className="container relative pt-20 pb-10">
        <div className="grid lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="relative grid place-items-center w-14 h-14 rounded-full overflow-hidden ring-1 ring-gold/40 shadow-[0_10px_30px_-10px_rgba(255,207,0,0.5)]">
                <Image src={SITE.logo} alt="MJKYP" width={56} height={56} className="object-cover" />
              </span>
              <div>
                <div className="font-serif text-2xl">{SITE.name}</div>
                <div className="text-xs uppercase tracking-[0.22em] text-gold/80">{SITE.fullName}</div>
              </div>
            </div>
            <p className="mt-6 max-w-md text-cream-100/80 font-serif italic text-lg leading-relaxed">
              “The Self you are searching for is already breathing you.”
            </p>
            <p className="mt-2 text-xs text-cream-100/50">— Abhijitnath Dada</p>
            <div className="mt-8 flex items-center gap-3">
              {[
                { Icon: MessageCircle, href: SITE.contact.whatsapp, label: 'WhatsApp' },
                { Icon: Youtube, href: SITE.contact.youtube, label: 'YouTube' },
                { Icon: Instagram, href: SITE.contact.instagram, label: 'Instagram' },
                { Icon: Facebook, href: SITE.contact.facebook, label: 'Facebook' },
                { Icon: Mail, href: 'mailto:' + SITE.contact.email, label: 'Email' }
              ].map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="grid place-items-center w-10 h-10 rounded-full border border-cream-100/15 hover:bg-saffron hover:border-saffron transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-gold/80 mb-4">Explore</div>
            <ul className="space-y-2 text-sm">
              {NAV.map(n => <li key={n.label}><Link href={n.href} className="text-cream-100/75 hover:text-gold">{n.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-gold/80 mb-4">Sangha</div>
            <ul className="space-y-2 text-sm text-cream-100/75">
              <li>{SITE.contact.phoneDisplay}</li>
              <li>{SITE.contact.email}</li>
              <li><Link href="/events/new-sadhak-registration" className="hover:text-gold">New Sadhak Registration</Link></li>
              <li><Link href="/events/palampur-retreat-2026" className="hover:text-gold">Palampur 2026</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream-100/10 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-cream-100/50">
          <div>© {new Date().getFullYear()} {SITE.fullName}. Offered in service.</div>
          <div className="font-deva text-gold/70 text-base">सर्वे भवन्तु सुखिनः</div>
        </div>
      </div>
    </footer>
  );
}
