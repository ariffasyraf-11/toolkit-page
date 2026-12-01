import { describe, expect, it } from 'vitest';
import { categories, tools } from '../../src/data/tools';
describe('tool registry', () => {
  it('contains 12 unique planned tools in valid categories', () => {
    expect(tools).toHaveLength(12);
    expect(new Set(tools.map(tool => tool.slug)).size).toBe(tools.length);
    expect(tools.every(tool => categories.includes(tool.category))).toBe(true);
    expect(tools.filter(tool => tool.available).map(tool => tool.slug)).toEqual(['word-counter','case-converter','text-cleaner','json-formatter','csv-viewer','csv-to-json','qr-code-generator','password-generator','uuid-generator','base64','url-encoder','hash-generator']);
  });
});
