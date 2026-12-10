import { describe, expect, it } from 'vitest';
import QRCode from 'qrcode';
import { textStats, convertCase, cleanText } from '../../src/lib/text';
import { formatJson, parseCsv, csvToJson } from '../../src/lib/data';
import { generatePassword, generateUuids, secureIndex } from '../../src/lib/generators';
import { encodeBase64, decodeBase64, convertUrl, hashText } from '../../src/lib/developer';
import { assertTextSize, boundedOutput, MAX_OUTPUT_CHARS } from '../../src/lib/limits';

describe('Phase 7.3A reliability', () => {
  it('counts Unicode code points, not graphemes', () => {
    expect(textStats('e\u0301 😀').characters).toBe(4);
    expect(textStats('中文').words).toBe(1);
  });
  it('handles Unicode case and sentence boundaries', () => {
    expect(convertCase('élan. 世界','sentence')).toBe('Élan. 世界');
    expect(convertCase('straße','upper')).toBe('STRASSE');
  });
  it('normalizes line endings without removing content when disabled', () => {
    expect(cleanText('a\r\nb\rc',{trimLines:false,collapseSpaces:false,removeBlankLines:false})).toBe('a\nb\nc');
  });
  it('rejects overflowing JSON numbers and documents native precision', () => {
    expect(()=>formatJson('1e400')).toThrow(/finite range/);
    expect(formatJson('9007199254740993',null)).toBe('9007199254740992');
    expect(formatJson('{"a":1,"a":2}',null)).toBe('{"a":2}');
  });
  it('preserves CSV string values, empty cells and quoted newlines', () => {
    const table=parseCsv('id,name,note\r\n0001,"A, B","line\nline"\r\n0002,,x',',');
    expect(JSON.parse(csvToJson(table))).toEqual([{id:'0001',name:'A, B',note:'line\nline'},{id:'0002',name:'',note:'x'}]);
    expect(()=>parseCsv(Array.from({length:501},(_,i)=>'c'+i).join(','),',')).toThrow(/500-column/);
  });
  it('creates QR matrices for Unicode and rejects excessive capacity', () => {
    expect(QRCode.create('你好 🌍',{errorCorrectionLevel:'M'}).modules.size).toBeGreaterThan(0);
    expect(()=>QRCode.create('a'.repeat(10000),{errorCorrectionLevel:'M'})).toThrow();
  });
  it('validates random index and password bounds', () => {
    expect(()=>secureIndex(0)).toThrow();
    expect(()=>secureIndex(257)).toThrow();
    expect(generatePassword(128,['digits'])).toMatch(/^\d{128}$/);
    expect(()=>generatePassword(129,['digits'])).toThrow();
    expect(()=>generatePassword(8.5,['digits'])).toThrow();
  });
  it('validates UUID count and version at batch boundary', () => {
    const values=generateUuids(100);
    expect(new Set(values).size).toBe(100);
    expect(values.every(v=>/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(v))).toBe(true);
    expect(()=>generateUuids(0)).toThrow();
  });
  it('preserves BOM and rejects invalid UTF-8 and malformed Base64', () => {
    expect(decodeBase64(encodeBase64('\uFEFFhello'))).toBe('\uFEFFhello');
    expect(()=>encodeBase64('\uD800')).toThrow(/Unicode/);
    for(const value of ['a===','ab=c','abcd=','/w=='])expect(()=>decodeBase64(value)).toThrow();
    expect(decodeBase64('YQ==\n')).toBe('a');
  });
  it('preserves URL plus signs and handles malformed escapes', () => {
    expect(convertUrl('a+b','decode')).toBe('a+b');
    expect(convertUrl('a/b?c=d','encode',false)).toBe('a/b?c=d');
    expect(()=>convertUrl('%E0%A4','decode')).toThrow();
  });
  it('matches empty SHA-256 reference vector', async () => {
    expect(await hashText('','SHA-256')).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  });
  it('enforces UTF-8 and output limits', () => {
    expect(()=>assertTextSize('😀',3)).toThrow();
    expect(()=>assertTextSize('😀',4)).not.toThrow();
    expect(()=>boundedOutput('x'.repeat(MAX_OUTPUT_CHARS+1))).toThrow();
  });
});
