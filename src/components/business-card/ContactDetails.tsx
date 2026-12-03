import { AtSign, Globe2, MapPin, Phone } from 'lucide-react';
import type { BusinessCardProfile } from '@/data/businessCards';

export default function ContactDetails({ profile, compact = false }: { profile: BusinessCardProfile; compact?: boolean }) {
  const details = [
    ...(profile.phone ? [{ label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}`, Icon: Phone }] : []),
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: AtSign },
    ...(profile.website ? [{ label: 'Website', value: profile.website.replace(/^https?:\/\//, '').replace(/\/$/, ''), href: profile.website, Icon: Globe2 }] : []),
    ...(profile.address ? [{ label: 'Address', value: profile.address, href: `https://maps.google.com/?q=${encodeURIComponent(profile.address)}`, Icon: MapPin }] : []),
  ];

  if (compact) {
    return (
      <div className="business-card-contact-details">
        {details.map(({ label, value, href, Icon }) => (
          <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="business-card-contact-link flex min-w-0">
            <span className="business-card-contact-icon business-card-icon-tile shrink-0"><Icon size={16} aria-hidden="true" /></span>
            <span className="business-card-contact-copy min-w-0"><span className="business-card-contact-value block font-semibold text-slate-800">{value}</span></span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="business-card-contact-details">
      {details.map(({ label, value, href, Icon }) => (
        <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="business-profile-contact-row">
          <span className="business-profile-row-icon"><Icon size={20} aria-hidden="true" /></span>
          <span className="business-profile-row-copy">
            <span className="business-profile-row-label">{label}</span>
            <span className="business-card-contact-value">{value}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
