import Link from 'next/link';
import Image from 'next/image';
import { SITE, NAV } from '@/lib/content';

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="20" fill="#25D366"/>
      <path fill="white" d="M28.3 11.7A11.7 11.7 0 0020 8.3c-6.4 0-11.7 5.2-11.7 11.7 0 2.1.6 4.1 1.6 5.8L8.3 31.7l6-1.6c1.7 1 3.6 1.5 5.6 1.5h.1c6.4 0 11.7-5.2 11.7-11.7 0-3.1-1.2-6-3.4-8.2zm-8.3 18c-1.7 0-3.4-.5-4.9-1.4l-.3-.2-3.8 1 1-3.7-.2-.3c-1-1.5-1.5-3.3-1.5-5.1 0-5.3 4.3-9.6 9.6-9.6 2.6 0 5 1 6.8 2.8a9.5 9.5 0 012.8 6.8c0 5.3-4.3 9.7-9.5 9.7zm5.3-7.2c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.7.9-.9 1.1-.2.2-.4.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.8-.7-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.4.5-.5.2-.2.2-.3.3-.5.1-.2.1-.4 0-.5-.1-.1-.6-1.5-.9-2.1-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.3-.3.2-1 1-.9 2.4s1 2.7 1.2 2.9c.1.2 2.1 3.1 5 4.4.7.3 1.3.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.6.2-1.2.1-1.3-.1-.1-.3-.2-.5-.4z"/>
    </svg>
  );
}

function YouTubeIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="20" fill="#FF0000"/>
      <path fill="white" d="M33 14.2a3.8 3.8 0 00-2.7-2.7C28 11 20 11 20 11s-8 0-10.3.5a3.8 3.8 0 00-2.7 2.7C7 16.5 7 20 7 20s0 3.5.7 5.8a3.8 3.8 0 002.7 2.7C12.5 29 20 29 20 29s8 0 10.3-.5a3.8 3.8 0 002.7-2.7c.7-2.3.7-5.8.7-5.8s0-3.5-.7-5.8zM17 24v-8l7 4-7 4z"/>
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="ig-g" cx="25%" cy="115%" r="130%">
          <stop offset="0%" stopColor="#ffd676"/>
          <stop offset="30%" stopColor="#f86f3b"/>
          <stop offset="55%" stopColor="#d9317a"/>
          <stop offset="80%" stopColor="#8e3aaf"/>
          <stop offset="100%" stopColor="#4f60d2"/>
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill="url(#ig-g)"/>
      <rect x="11" y="11" width="18" height="18" rx="5" fill="none" stroke="white" strokeWidth="2"/>
      <circle cx="20" cy="20" r="5" fill="none" stroke="white" strokeWidth="2"/>
      <circle cx="27" cy="13" r="1.5" fill="white"/>
    </svg>
  );
}

function FacebookIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="20" fill="#1877F2"/>
      <path fill="white" d="M25 13h-3c-1 0-2 1-2 2v3h5l-1 4h-4v10h-4V22h-3v-4h3v-3c0-3 2-5 5-5h4v3z"/>
    </svg>
  );
}

function MailIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="20" fill="#4B5563"/>
      <rect x="9" y="13" width="22" height="15" rx="2" fill="none" stroke="white" strokeWidth="2"/>
      <path d="M9 16l11 8 11-8" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

const SOCIAL_LINKS = [
  { Icon: WhatsAppIcon, href: SITE.contact.whatsapp, label: 'WhatsApp' },
  { Icon: YouTubeIcon, href: SITE.contact.youtube, label: 'YouTube' },
  { Icon: InstagramIcon, href: SITE.contact.instagram, label: 'Instagram' },
  { Icon: FacebookIcon, href: SITE.contact.facebook, label: 'Facebook' },
  { Icon: MailIcon, href: 'mailto:' + SITE.contact.email, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden bg-gradient-to-b from-saffron-500 via-saffron-600 to-saffron-700 text-cream-50">
      <div className="absolute -top-16 inset-x-0 h-16 bg-gradient-to-b from-cream to-transparent" />
      <div className="container relative py-8">

        <div className="grid lg:grid-cols-4 gap-8 items-start">

          {/* Brand + Social */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="relative grid place-items-center w-10 h-10 rounded-full overflow-hidden ring-1 ring-gold/60 shadow-[0_6px_20px_-6px_rgba(255,207,0,0.5)]">
                <Image src={SITE.logo} alt="Himalayan Kriya Yogi Abhijitnath" width={40} height={40} className="object-cover" />
              </span>
              <div>
                <div className="font-serif text-lg text-cream-50 leading-tight">{SITE.name}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-gold">{SITE.fullName}</div>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              {SOCIAL_LINKS.map(({ Icon, href, label }) => (
                <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-80">
                  <Icon className="w-8 h-8" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-2">Explore</div>
            <ul className="space-y-1 text-sm">
              {NAV.map(n => (
                <li key={n.label}>
                  <Link href={n.href} className="text-cream-50 hover:text-gold transition-colors">{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sangha */}
          <div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-gold mb-2">Sangha</div>
            <ul className="space-y-1 text-sm text-cream-50">
              <li>{SITE.contact.phoneDisplay}</li>
              <li>{SITE.contact.email}</li>
              <li>
                <a href="https://mahavatarjyotikriyayogparivar.org/new-sadhak-registration/" target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">New Sadhak Registration</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-6 pt-4 border-t border-cream-50/20 flex flex-col md:flex-row gap-2 items-center justify-between text-xs text-cream-100">
          <div>© {new Date().getFullYear()} {SITE.fullName}. Offered in service.</div>
          <div className="font-deva text-gold text-sm">शुभम् भवतु</div>
        </div>

      </div>
    </footer>
  );
}
