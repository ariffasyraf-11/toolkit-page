import { describe, expect, it } from 'vitest';
import { textStats, convertCase, cleanText } from '../../src/lib/text';
describe('text utilities', () => {
  it('counts empty text and whitespace-separated words', () => {
    expect(textStats('').lines).toBe(0);
    expect(textStats('  one\r\ntwo 😀').words).toBe(3);
    expect(textStats('😀').characters).toBe(1);
    expect(textStats('a\r\nb\nc').lines).toBe(3);
    expect(textStats(' \t ').words).toBe(0);
  });
  it('converts all case modes', () => {
    expect(convertCase('Hello','upper')).toBe('HELLO');
    expect(convertCase('HELLO','lower')).toBe('hello');
    expect(convertCase('élan WORLD','title')).toBe('Élan World');
    expect(convertCase('hELLO. wORLD!','sentence')).toBe('Hello. World!');
  });
  it('cleans text with independent options', () => {
    expect(cleanText('  a   b \r\n\r\n c ', {trimLines:true, collapseSpaces:true, removeBlankLines:true})).toBe('a b\nc');
    expect(cleanText('  a   b \n\n', {trimLines:false, collapseSpaces:false, removeBlankLines:false})).toBe('  a   b \n\n');
  });
});
