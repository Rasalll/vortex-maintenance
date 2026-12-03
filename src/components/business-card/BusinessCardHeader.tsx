import { Building2 } from 'lucide-react';
import type { BusinessCardProfile } from '@/data/businessCards';

export default function BusinessCardHeader({ profile, compact = false, showLogo = true }: { profile: BusinessCardProfile; compact?: boolean; showLogo?: boolean }) {
  return (
    <header className={`business-card-header flex min-w-0 flex-col ${compact ? 'items-start text-left' : 'items-center text-center'}`}>
      {showLogo && (profile.companyLogo ? (
        <img src={profile.companyLogo} alt={`${profile.company} logo`} className={`${compact ? 'business-card-logo max-w-full' : 'mb-7 h-12 sm:h-14'} w-auto object-contain`} />
      ) : (
        <div className={`${compact ? 'business-card-logo-fallback' : 'mb-7 h-14 w-14 rounded-2xl'} grid place-items-center bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg`}>
          <Building2 size={compact ? 16 : 24} aria-hidden="true" />
        </div>
      ))}
      {!compact && <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700">Digital Business Card</p>}
      <div className={`business-card-person ${profile.profileImage ? 'business-card-person-with-image' : 'business-card-person-without-image'} ${compact ? '' : 'mt-3'}`}>
        {profile.profileImage && <img src={profile.profileImage} alt={`${profile.name} portrait`} className="business-card-profile-image" />}
        <div className="business-card-person-copy">
          <span className="business-card-name-accent" aria-hidden="true" />
          <div className="min-w-0">
            <h1 className={`business-card-name font-display font-bold tracking-tight text-slate-950 ${compact ? '' : 'text-3xl sm:text-4xl'}`}>{profile.name}</h1>
            <p className={`business-card-designation font-medium text-slate-600 ${compact ? '' : 'mt-2 text-base sm:text-lg'}`}>{profile.designation}</p>
            <p className={`business-card-company text-slate-500 ${compact ? '' : 'mt-1 text-sm'}`}>{profile.company}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
