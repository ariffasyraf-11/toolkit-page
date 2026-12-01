export function textStats(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/u).length : 0;
  return {
    words,
    characters: Array.from(text).length,
    withoutWhitespace: Array.from(text.replace(/\s/gu, '')).length,
    lines: text ? text.split(/\r\n|\r|\n/u).length : 0,
    readingMinutes: words / 200,
  };
}

export type CaseMode = 'upper' | 'lower' | 'title' | 'sentence';
export function convertCase(text: string, mode: CaseMode): string {
  switch (mode) {
    case 'upper': return text.toUpperCase();
    case 'lower': return text.toLowerCase();
    case 'title': return text.toLowerCase().replace(/(^|[^\p{L}\p{N}])(\p{L})/gu, (_, boundary: string, letter: string) => boundary + letter.toUpperCase());
    case 'sentence': return text.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, boundary: string, letter: string) => boundary + letter.toUpperCase());
  }
}

export interface CleanOptions { trimLines: boolean; collapseSpaces: boolean; removeBlankLines: boolean }
export function cleanText(text: string, options: CleanOptions): string {
  const lines = text.split(/\r\n|\r|\n/u).map(line => {
    let result = line;
    if (options.collapseSpaces) result = result.replace(/[ \t]+/gu, ' ');
    if (options.trimLines) result = result.trim();
    return result;
  });
  return (options.removeBlankLines ? lines.filter(line => line.trim() !== '') : lines).join('\n');
}
