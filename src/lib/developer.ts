export type HashAlgorithm = 'SHA-256' | 'SHA-512';
export function encodeBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}
export function decodeBase64(text: string): string {
  const normalized = text.replace(/[\t\n\f\r ]/g, '');
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(normalized)) throw new Error('Invalid standard Base64. Include padding when required.');
  return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(normalized), c=>c.charCodeAt(0)));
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
