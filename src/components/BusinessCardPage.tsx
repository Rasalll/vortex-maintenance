import { useEffect } from "react";
import { ArrowLeft, Download, ScanLine, UserRoundX } from "lucide-react";
import { getBusinessCardProfile } from "@/data/businessCards";
import BusinessCardHeader from "@/components/business-card/BusinessCardHeader";
import ContactDetails from "@/components/business-card/ContactDetails";
import SocialLinks from "@/components/business-card/SocialLinks";
import BusinessCardActionLinks from "@/components/business-card/BusinessCardActionLinks";
import QRCode from "@/components/business-card/QRCode";
import SaveContactButton from "@/components/business-card/SaveContactButton";

function setPageMetadata(title: string, description: string) {
  document.title = title;
  const setMeta = (selector: string, attribute: string, content: string) => {
    let element = document.head.querySelector<HTMLMetaElement>(selector);
    if (!element) {
      element = document.createElement("meta");
      if (selector.includes("property="))
        element.setAttribute(
          "property",
          selector.match(/property="([^"]+)"/)?.[1] ?? "",
        );
      else element.name = selector.match(/name="([^"]+)"/)?.[1] ?? "";
      document.head.appendChild(element);
    }
    element.setAttribute(attribute, content);
  };
  setMeta('meta[name="description"]', "content", description);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", description);
}

export default function BusinessCardPage({ username }: { username: string }) {
  const profile = getBusinessCardProfile(username);
  const description = profile
    ? `${profile.name} — ${profile.designation} at ${profile.company}. Save contact details and connect.`
    : "The requested VORTEX Global Technologies digital business card could not be found.";

  useEffect(() => {
    setPageMetadata(
      profile
        ? `${profile.name} | ${profile.company}`
        : "Business Card Not Found | VORTEX",
      description,
    );
    return () =>
      setPageMetadata(
        "VORTEX Global Technologies — Learn Today. Lead Tomorrow.",
        "VORTEX Global Technologies is an AI-integrated technology company delivering AI education, software solutions, automation, IoT, startup incubation, and digital marketing.",
      );
  }, [profile, description]);

  if (!profile) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50 px-5 py-12">
        <div className="max-w-md text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-violet-100 text-violet-700">
            <UserRoundX size={30} />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold text-slate-900">
            Card not found
          </h1>
          <p className="mt-3 text-slate-600">
            We couldn't find a business card for “{username}”. Check the link
            and try again.
          </p>
          <a
            href="/"
            className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-slate-900 px-5 text-sm font-semibold text-white"
          >
            <ArrowLeft size={16} />
            Return to VORTEX
          </a>
        </div>
      </main>
    );
  }

  const downloadPdf = () => window.print();

  return (
    <main className="business-card-page relative min-h-screen overflow-hidden bg-slate-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[min(90vw,56rem)] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-200/50 to-violet-200/50 blur-3xl" />
      <div className="business-card-print-content relative mx-auto flex w-full max-w-6xl flex-col items-center">
        <a
          href="/"
          className="no-print mb-5 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          VORTEX Global Technologies
        </a>
        <article className="business-profile-screen-layout business-profile-card relative mx-auto w-full">
          <svg
            className="business-card-waves pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 700 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cardWaveTop" x1="0" x2="1" y1="0" y2="1">
                <stop stopColor="#08b8f5" />
                <stop offset="0.55" stopColor="#2351f5" />
                <stop offset="1" stopColor="#cf16df" />
              </linearGradient>
              <linearGradient id="cardWaveBottom" x1="0" x2="1" y1="0" y2="0">
                <stop stopColor="#00a9f5" />
                <stop offset="0.55" stopColor="#2646ef" />
                <stop offset="1" stopColor="#8c1ce5" />
              </linearGradient>
            </defs>
            <path
              d="M420 0h280v74c-53 30-104 17-153-5-45-20-81-39-127-69Z"
              fill="url(#cardWaveTop)"
              opacity=".94"
            />
            <path
              d="M0 365c68 18 116 49 181 42 52-6 86-31 143 28H0Z"
              fill="url(#cardWaveBottom)"
              opacity=".9"
            />
            <path
              d="M0 382c65 16 116 41 179 35 54-5 88-23 145 15H0Z"
              fill="url(#cardWaveTop)"
              opacity=".54"
            />
          </svg>
          <div className="business-card-layout business-profile-layout relative grid">
            <div className="business-card-identity business-profile-main flex min-w-0 flex-col">
              <section className="business-profile-header" aria-label="Profile">
                <BusinessCardHeader profile={profile} compact showLogo />
              </section>
              <section
                className="business-card-contact-list business-profile-contact-section"
                aria-labelledby="contact-heading"
              >
                <h2
                  id="contact-heading"
                  className="business-profile-section-title"
                >
                  Contact
                </h2>
                <ContactDetails profile={profile} />
                <SocialLinks profile={profile} />
                <BusinessCardActionLinks profile={profile} />
              </section>
            </div>
            <aside className="business-card-qr-panel business-profile-aside flex min-w-0 flex-col items-center">
              {profile.companyLogo && (
                <div className="business-card-qr-logo-container business-card-print-logo">
                  <img
                    src={profile.companyLogo}
                    alt={`${profile.company} logo`}
                    className="business-card-qr-logo"
                  />
                </div>
              )}
              <div className="business-card-qr-content">
                {profile.qrImage && (
                  <QRCode src={profile.qrImage} name={profile.name} />
                )}
                <div className="business-card-qr-caption inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-700 font-semibold text-white">
                  <ScanLine aria-hidden="true" />
                  <span>
                    Scan QR to
                    <br />
                    Add Contact
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </article>
        <article className="business-card-print-area business-card-pdf-only relative mx-auto w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
          <svg
            className="business-card-waves pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 700 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="pdfCardWaveTop" x1="0" x2="1" y1="0" y2="1">
                <stop stopColor="#08b8f5" />
                <stop offset="0.55" stopColor="#2351f5" />
                <stop offset="1" stopColor="#cf16df" />
              </linearGradient>
              <linearGradient
                id="pdfCardWaveBottom"
                x1="0"
                x2="1"
                y1="0"
                y2="0"
              >
                <stop stopColor="#00a9f5" />
                <stop offset="0.55" stopColor="#2646ef" />
                <stop offset="1" stopColor="#8c1ce5" />
              </linearGradient>
            </defs>
            <path
              d="M420 0h280v74c-53 30-104 17-153-5-45-20-81-39-127-69Z"
              fill="url(#pdfCardWaveTop)"
              opacity=".94"
            />
            <path
              d="M0 365c68 18 116 49 181 42 52-6 86-31 143 28H0Z"
              fill="url(#pdfCardWaveBottom)"
              opacity=".9"
            />
            <path
              d="M0 382c65 16 116 41 179 35 54-5 88-23 145 15H0Z"
              fill="url(#pdfCardWaveTop)"
              opacity=".54"
            />
          </svg>
          <div className="business-card-layout relative grid h-full">
            <div className="business-card-identity flex min-w-0 flex-col justify-center">
              <BusinessCardHeader profile={profile} compact showLogo={false} />
              <div className="business-card-contact-list">
                <ContactDetails profile={profile} compact />
                <SocialLinks profile={profile} compact />
              </div>
            </div>
            <div className="business-card-qr-panel flex min-w-0 flex-col items-center justify-center">
              {profile.companyLogo && (
                <div className="business-card-qr-logo-container">
                  <img
                    src={profile.companyLogo}
                    alt={`${profile.company} logo`}
                    className="business-card-qr-logo"
                  />
                </div>
              )}
              <div className="business-card-qr-content">
                {profile.qrImage && (
                  <QRCode src={profile.qrImage} name={profile.name} />
                )}
                <div className="business-card-qr-caption inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-700 font-semibold text-white">
                  <ScanLine aria-hidden="true" />
                  <span>
                    Scan QR to
                    <br />
                    Add Contact
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
        <div className="no-print business-card-actions mt-5 flex w-full items-center gap-3">
          <button
            type="button"
            onClick={downloadPdf}
            className="inline-flex min-h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-violet-300 sm:min-h-14 sm:gap-2.5 sm:px-6 sm:text-base"
          >
            <Download size={19} aria-hidden="true" />
            Download PDF
          </button>
          <SaveContactButton profile={profile} variant="secondary" />
        </div>
      </div>
    </main>
  );
}
