import { readFileSync, readdirSync, existsSync, realpathSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';

// Record actual Rollup module contributors; keep evidence out of public output.
export function distributionInventory() {
  const packages = new Map();
  function identify(id) {
    const clean = id.replace(/^\0/, '').split('?')[0];
    if (!clean.includes('/node_modules/') && !clean.includes('\\node_modules\\')) return;
    if (!existsSync(clean)) return;
    let dir = dirname(realpathSync(clean));
    while (dir !== dirname(dir)) {
      const file = join(dir, 'package.json');
      if (existsSync(file)) {
        const pkg = JSON.parse(readFileSync(file, 'utf8'));
        if (pkg.name && pkg.version) return {dir, pkg};
      }
      dir = dirname(dir);
    }
  }
  return {
    name: 'utilitykit-distribution-inventory',
    apply: 'build',
    generateBundle(_options, bundle) {
      for (const asset of Object.values(bundle)) {
        if (asset.type !== 'chunk') continue;
        for (const [id, info] of Object.entries(asset.modules)) {
          if (!info.renderedLength) continue;
          const found = identify(id);
          if (!found) continue;
          const {dir, pkg} = found;
          const key = pkg.name + '@' + pkg.version;
          const entry = packages.get(key) ?? {name:pkg.name,version:pkg.version,license:pkg.license??null,files:[],notices:[]};
          if (!entry.files.includes(asset.fileName)) entry.files.push(asset.fileName);
          for (const name of readdirSync(dir).filter(n=>/^(licen[cs]e|copying|notice|copyright)([._-]|$)/i.test(n))) {
            try {
              const text = readFileSync(join(dir,name),'utf8');
              if (!entry.notices.some(n=>n.name===name&&n.text===text)) entry.notices.push({name,text});
            } catch (error) { if (error.code !== 'EISDIR') throw error; }
          }
          packages.set(key,entry);
        }
      }
      // Emit per-bundle evidence only for client builds; server reports may differ.
      if (!_options.dir || !basename(_options.dir).includes('server')) {
        const entries = [...packages.values()].sort((a,b)=>a.name.localeCompare(b.name));
        this.emitFile({type:'asset',fileName:'third-party-bundle-inventory.json',source:JSON.stringify(entries,null,2)});
      }
    }
  };
}
