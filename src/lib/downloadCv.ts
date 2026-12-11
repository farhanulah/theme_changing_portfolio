/** Download the CNIC-free public CV. The PDF data loads only on click,
 *  so it never slows the first page load. */
export async function downloadCv() {
  const { cvDataUri } = await import('../data/cv');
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
