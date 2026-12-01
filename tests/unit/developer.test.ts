import { describe, expect, it } from 'vitest';
import { encodeBase64, decodeBase64, convertUrl, hashText, hashBytes } from '../../src/lib/developer';
describe('developer utilities',()=>{
  it('round trips UTF-8 and rejects malformed Base64',()=>{
    expect(encodeBase64('hello')).toBe('aGVsbG8=');
    expect(decodeBase64(encodeBase64('你好 🌍'))).toBe('你好 🌍');
    expect(decodeBase64('')).toBe('');
    expect(()=>decodeBase64('!')).toThrow();
    expect(()=>decodeBase64('/w==')).toThrow();
  });
  it('encodes URI components and preserves full URI delimiters',()=>{
    expect(convertUrl('a b&c','encode')).toBe('a%20b%26c');
    expect(convertUrl('a%20b%26c','decode')).toBe('a b&c');
    expect(convertUrl('https://example.com/a b','encode',false)).toBe('https://example.com/a%20b');
    expect(()=>convertUrl('%ZZ','decode')).toThrow();
  });
  it('matches SHA known vectors',async ()=>{
    expect(await hashText('abc','SHA-256')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    expect(await hashText('abc','SHA-512')).toBe('ddaf35a193617abacc417349ae20413112e6fa4e89a97ea20a9eeee64b55d39a2192992a274fc1a836ba3c23a3feebbd454d4423643ce80e2a9ac94fa54ca49f');
    expect(await hashBytes(new TextEncoder().encode('abc'),'SHA-256')).toBe(await hashText('abc','SHA-256'));
  });
});
