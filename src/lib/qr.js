import QRCode from 'qrcode';

export function buildAccessUrl(username) {
  const base =
    import.meta.env.VITE_APP_URL?.replace(/\/+$/, '') ||
    `${window.location.origin}${window.location.pathname.replace(/\/+$/, '')}`;

  return `${base}/#/acceso?u=${encodeURIComponent(username)}`;
}

export async function generateQrDataUrl(text, { size = 400 } = {}) {
  return QRCode.toDataURL(text, {
    width: size,
    margin: 2, // zona de silencio mínima
    errorCorrectionLevel: 'M',
    color: {
      dark: '#1A1A1A',
      light: '#FFFFFF',
    },
  });
}

export function downloadDataUrl(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}