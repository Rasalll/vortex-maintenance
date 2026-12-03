import { Instagram, Linkedin, MessageCircle } from 'lucide-react';
import type { BusinessCardProfile } from '@/data/businessCards';

export default function SocialLinks({ profile, compact = false }: { profile: BusinessCardProfile; compact?: boolean }) {
  const links = [
    { label: `@${profile.instagram.replace(/^@/, '')}`, href: `https://instagram.com/${profile.instagram.replace(/^@/, '')}`, Icon: Instagram },
    ...(profile.linkedin ? [{ label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin }] : []),
    ...(profile.whatsapp ? [{ label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`, Icon: MessageCircle }] : []),
  ];

  if (compact) {
    return (
      <div className="business-card-social-links">
        {links.map(({ label, href, Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className="business-card-social-link inline-flex items-center font-semibold text-slate-700">
            <span className="business-card-icon-tile"><Icon size={16} aria-hidden="true" /></span>
            <span>{label}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="business-card-social-list">
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className="business-profile-contact-row">
          <span className="business-profile-row-icon"><Icon size={20} aria-hidden="true" /></span>
          <span className="business-profile-row-copy">
            <span className="business-profile-row-label">{label.startsWith('@') ? 'Instagram' : label}</span>
            <span className="business-card-contact-value">{label.startsWith('@') ? label : href}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
