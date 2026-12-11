import { cvDataUri } from '../data/cv';

/** Download the CNIC-free public CV via a Blob URL (data-URI downloads fail on mobile Safari). */
export function downloadCv() {
  const base64 = cvDataUri.split(',')[1] ?? '';
  const bytes = atob(base64);
  const buf = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) buf[i] = bytes.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([buf], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Farhan_Ullah_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
