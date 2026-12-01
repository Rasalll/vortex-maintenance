import { Instagram, Linkedin, MessageCircle } from 'lucide-react';
import type { BusinessCardProfile } from '@/data/businessCards';

export default function SocialLinks({ profile, compact = false }: { profile: BusinessCardProfile; compact?: boolean }) {
  const links = [
    { label: `@${profile.instagram.replace(/^@/, '')}`, href: `https://instagram.com/${profile.instagram.replace(/^@/, '')}`, Icon: Instagram },
    ...(profile.linkedin ? [{ label: 'LinkedIn', href: profile.linkedin, Icon: Linkedin }] : []),
    ...(profile.whatsapp ? [{ label: 'WhatsApp', href: `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`, Icon: MessageCircle }] : []),
  ];

  return (
    <div className={`flex flex-wrap ${compact ? 'business-card-social-links' : 'gap-3'}`}>
      {links.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" className={`inline-flex items-center font-semibold text-slate-700 ${compact ? 'business-card-social-link hover:text-violet-700' : 'min-h-11 gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm transition hover:border-violet-300 hover:text-violet-700'}`}>
          {compact ? <span className="business-card-icon-tile"><Icon size={16} aria-hidden="true" /></span> : <Icon size={17} aria-hidden="true" />}
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
