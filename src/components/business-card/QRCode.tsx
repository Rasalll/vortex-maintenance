export default function QRCode({ src, name }: { src: string; name: string }) {
  return (
    <div className="business-card-qr-frame">
      <img src={src} alt={`${name} business card QR code`} className="business-card-qr-image block h-auto w-full" />
    </div>
  );
}
