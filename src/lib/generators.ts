export const characterGroups = { upper:'ABCDEFGHIJKLMNOPQRSTUVWXYZ', lower:'abcdefghijklmnopqrstuvwxyz', digits:'0123456789', symbols:'!@#$%^&*()-_=+[]{};:,.?' } as const;
export type Group = keyof typeof characterGroups;
export function secureIndex(size:number):number {
  if(!Number.isInteger(size)||size<1||size>256) throw new Error('Invalid random range.');
  const bytes=new Uint8Array(1); const limit=256-256%size;
  do { crypto.getRandomValues(bytes); } while(bytes[0]>=limit);
  return bytes[0]%size;
}
export function generatePassword(length:number, groups:Group[]):string {
  const selected=[...new Set(groups)].map(group=>characterGroups[group]);
  if(!Number.isInteger(length)||length<8||length>128) throw new Error('Length must be 8–128.');
  if(!selected.length) throw new Error('Select at least one character group.');
  const alphabet=selected.join('');
  const chars=selected.map(group=>group[secureIndex(group.length)]);
  while(chars.length<length) chars.push(alphabet[secureIndex(alphabet.length)]);
  for(let i=chars.length-1;i>0;i--){const j=secureIndex(i+1);[chars[i],chars[j]]=[chars[j],chars[i]];}
  return chars.join('');
}
export function generateUuids(count:number):string[] {
  if(!Number.isInteger(count)||count<1||count>100) throw new Error('Count must be 1–100.');
  return Array.from({length:count},()=>crypto.randomUUID());
}
