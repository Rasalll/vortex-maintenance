import { AtSign, Globe2, MapPin, Phone } from 'lucide-react';
import type { BusinessCardProfile } from '@/data/businessCards';

export default function ContactDetails({ profile }: { profile: BusinessCardProfile }) {
  const details = [
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}`, Icon: Phone },
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: AtSign },
    ...(profile.website ? [{ label: 'Website', value: profile.website.replace(/^https?:\/\//, '').replace(/\/$/, ''), href: profile.website, Icon: Globe2 }] : []),
    ...(profile.address ? [{ label: 'Address', value: profile.address, href: `https://maps.google.com/?q=${encodeURIComponent(profile.address)}`, Icon: MapPin }] : []),
  ];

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
