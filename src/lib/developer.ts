export type HashAlgorithm = 'SHA-256' | 'SHA-512';
export function encodeBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  // Reject unpaired UTF-16 surrogates rather than silently replacing them.
  if (new TextDecoder('utf-8', {ignoreBOM:true}).decode(bytes) !== text) throw new Error('Input contains invalid Unicode.');
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
export function decodeBase64(text: string): string {
  const normalized = text.replace(/[\t\n\f\r ]/g, '');
  if (normalized.length % 4 !== 0 || /[^A-Za-z0-9+/=]/.test(normalized) || /=[^=]/.test(normalized) || normalized.endsWith('===') || normalized.startsWith('=')) throw new Error('Invalid standard Base64. Include padding when required.');
  return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(Uint8Array.from(atob(normalized), c=>c.charCodeAt(0)));
}
export function convertUrl(text: string, mode: 'encode' | 'decode', component = true): string {
  if (mode === 'encode') return component ? encodeURIComponent(text) : encodeURI(text);
  return component ? decodeURIComponent(text) : decodeURI(text);
}
export async function hashBytes(bytes: Uint8Array<ArrayBuffer>, algorithm: HashAlgorithm): Promise<string> {
  const digest = await crypto.subtle.digest(algorithm, bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
}
export function hashText(text: string, algorithm: HashAlgorithm): Promise<string> {
  return hashBytes(new TextEncoder().encode(text), algorithm);
}
