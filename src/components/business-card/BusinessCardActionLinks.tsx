import type { BusinessCardProfile } from '@/data/businessCards';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path fill="#25D366" d="M12.04 2a9.94 9.94 0 0 0-8.59 14.94L2.1 21.9l5.08-1.33A9.94 9.94 0 1 0 12.04 2Z" />
      <path fill="#fff" d="M17.35 14.25c-.29-.14-1.72-.85-1.99-.94-.27-.1-.46-.14-.65.14-.2.29-.75.94-.92 1.13-.17.2-.34.22-.63.08-.29-.15-1.23-.45-2.34-1.44-.87-.77-1.46-1.73-1.63-2.02-.17-.29-.02-.45.13-.6.13-.13.29-.34.43-.51.15-.17.2-.29.29-.48.1-.2.05-.36-.02-.51-.07-.14-.65-1.56-.89-2.13-.24-.56-.47-.48-.65-.49l-.56-.01c-.2 0-.51.07-.77.36-.27.29-1.02 1-1.02 2.43 0 1.44 1.04 2.82 1.19 3.01.14.2 2.05 3.13 4.98 4.39.7.3 1.24.48 1.67.61.7.22 1.33.19 1.83.11.56-.08 1.72-.7 1.96-1.38.24-.68.24-1.26.17-1.38-.07-.12-.26-.19-.55-.34Z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.16a11 11 0 0 0 0 9.88l3.68-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.73 1 4.02 3.45 2.16 7.06l3.68 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
    </svg>
  );
}

export default function BusinessCardActionLinks({ profile }: { profile: BusinessCardProfile }) {
  const whatsappNumber = (profile.whatsapp || profile.phone || '').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;
  const businessPlaceID = profile.businessPlaceID?.trim();
  const reviewUrl = businessPlaceID
    ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(businessPlaceID)}`
    : undefined;

  if (!whatsappNumber && !reviewUrl) return null;

  return (
    <div className={`no-print business-card-action-links ${whatsappNumber ? '' : 'business-card-action-links-single'}`} aria-label="Quick actions">
      {whatsappNumber && (
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="business-card-action-link business-card-whatsapp-link">
          <span className="business-card-action-icon"><WhatsAppIcon /></span>
          <span>Contact on WhatsApp</span>
        </a>
      )}
      {reviewUrl && (
        <a href={reviewUrl} target="_blank" rel="noreferrer" className="business-card-action-link">
          <span className="business-card-action-icon"><GoogleIcon /></span>
          <span>Google Review</span>
        </a>
      )}
    </div>
  );
}
