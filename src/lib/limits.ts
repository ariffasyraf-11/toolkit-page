export const MAX_INPUT_BYTES = 5 * 1024 * 1024;
export const MAX_LIVE_TEXT_BYTES = 256 * 1024;
export const MAX_OUTPUT_CHARS = 10 * 1024 * 1024;
export function assertTextSize(value: string, max = MAX_INPUT_BYTES): void {
  if (new TextEncoder().encode(value).length > max) throw new Error('Input exceeds the supported size limit.');
}
export function boundedOutput(value: string): string {
  if (value.length > MAX_OUTPUT_CHARS) throw new Error('Output exceeds the supported size limit.');
  return value;
}
