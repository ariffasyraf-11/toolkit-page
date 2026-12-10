import Papa from 'papaparse';

export function formatJson(input: string, indent: number | null = 2): string {
  const parsed: unknown = JSON.parse(input, (_key, value: unknown) => { if (typeof value === 'number' && !Number.isFinite(value)) throw new Error('JSON number exceeds the supported finite range.'); return value; });
  return JSON.stringify(parsed, null, indent ?? 0);
}
export interface CsvTable { headers: string[]; rows: string[][]; delimiter: string }
export function parseCsv(input: string, delimiter = ''): CsvTable {
  if (!input.trim()) throw new Error('Enter or select CSV data.');
  const result = Papa.parse<string[]>(input.replace(/^\uFEFF/, ''), { delimiter, skipEmptyLines: 'greedy' });
  const errors = result.errors.filter(error => !(error.code === 'UndetectableDelimiter' && delimiter === ''));
  if (errors.length) throw new Error(errors[0].message);
  const [headers, ...rows] = result.data;
  if (!headers?.length || headers.some(header => !header.trim())) throw new Error('Every column needs a header.');
  if (headers.length > 500) throw new Error('CSV exceeds the 500-column limit.');
  if (rows.length > 100000) throw new Error('CSV exceeds the 100,000-row limit.');
  if (new Set(headers).size !== headers.length) throw new Error('Duplicate column headers are not supported.');
  const mismatch = rows.findIndex(row => row.length !== headers.length);
  if (mismatch !== -1) throw new Error('Data row ' + (mismatch + 1) + ' has the wrong number of columns.');
  return { headers, rows, delimiter: result.meta.delimiter };
}
export function csvToJson(table: CsvTable): string {
  return JSON.stringify(table.rows.map(row => Object.fromEntries(table.headers.map((header, i) => [header, row[i]]))), null, 2);
}
