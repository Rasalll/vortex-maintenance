import { AtSign, Globe2, MapPin, Phone } from 'lucide-react';
import type { BusinessCardProfile } from '@/data/businessCards';

export default function ContactDetails({ profile, compact = false }: { profile: BusinessCardProfile; compact?: boolean }) {
  const details = [
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}`, Icon: Phone },
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: AtSign },
    ...(profile.website ? [{ label: 'Website', value: profile.website.replace(/^https?:\/\//, '').replace(/\/$/, ''), href: profile.website, Icon: Globe2 }] : []),
    ...(profile.address ? [{ label: 'Address', value: profile.address, href: `https://maps.google.com/?q=${encodeURIComponent(profile.address)}`, Icon: MapPin }] : []),
  ];

  return (
    <div className={`business-card-contact-details ${compact ? '' : 'space-y-3'}`}>
      {details.map(({ label, value, href, Icon }) => (
        <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={`flex min-w-0 items-center ${compact ? 'business-card-contact-link' : 'gap-4 rounded-2xl border border-slate-200 bg-white/80 p-4 transition hover:border-violet-300 hover:shadow-sm'}`}>
          <span className={`business-card-contact-icon ${compact ? 'business-card-icon-tile shrink-0' : 'grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-50 to-violet-100 text-violet-700'}`}><Icon size={compact ? 16 : 19} aria-hidden="true" /></span>
          <span className="business-card-contact-copy min-w-0"><span className={`business-card-contact-value block font-semibold text-slate-800 ${compact ? '' : 'break-all text-sm'}`}>{value}</span>{!compact && <span className="mt-0.5 block text-xs font-medium uppercase tracking-wider text-slate-400">{label}</span>}</span>
        </a>
      ))}
    </div>
  );
}
