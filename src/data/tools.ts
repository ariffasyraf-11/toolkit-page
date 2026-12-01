export const categories = ['Text', 'Data', 'Generators', 'Developer'] as const;
export type Category = (typeof categories)[number];
export interface Tool { slug: string; name: string; category: Category; available: boolean }
export const tools: readonly Tool[] = [
  {slug:'word-counter',name:'Word Counter',category:'Text',available:false},
  {slug:'case-converter',name:'Case Converter',category:'Text',available:false},
  {slug:'text-cleaner',name:'Text Cleaner',category:'Text',available:false},
  {slug:'json-formatter',name:'JSON Formatter',category:'Data',available:false},
  {slug:'csv-viewer',name:'CSV Viewer',category:'Data',available:false},
  {slug:'csv-to-json',name:'CSV to JSON',category:'Data',available:false},
  {slug:'qr-code-generator',name:'QR Code Generator',category:'Generators',available:false},
  {slug:'password-generator',name:'Password Generator',category:'Generators',available:false},
  {slug:'uuid-generator',name:'UUID Generator',category:'Generators',available:false},
  {slug:'base64',name:'Base64 Encoder / Decoder',category:'Developer',available:false},
  {slug:'url-encoder',name:'URL Encoder / Decoder',category:'Developer',available:false},
  {slug:'hash-generator',name:'Hash Generator',category:'Developer',available:false},
];
