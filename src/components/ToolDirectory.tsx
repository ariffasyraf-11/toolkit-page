import { useState } from 'react';
import { categories, tools } from '../data/tools';
export default function ToolDirectory() {
  const [query, setQuery] = useState('');
  const filtered = tools.filter(tool => tool.name.toLowerCase().includes(query.trim().toLowerCase()));
  return <section className="space-y-6">
    <label className="block">Search planned tools
      <input type="search" className="mt-2 block w-full rounded border p-3" value={query} onChange={e => setQuery(e.target.value)} />
    </label>
    {filtered.length === 0 && <p role="status">No matching tools.</p>}
    {categories.map(category => {
      const items = filtered.filter(tool => tool.category === category);
      return items.length > 0 && <section key={category}>
        <h2 className="mb-3 text-xl font-semibold">{category}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(tool => <li key={tool.slug} className="rounded-lg border border-current/20 p-4">
            {tool.available ? <a href={'/tools/' + tool.slug + '/'}>{tool.name}</a> : <span>{tool.name}</span>}
            {!tool.available && <span className="mt-2 block text-sm opacity-70">Coming soon</span>}
          </li>)}
        </ul>
      </section>;
    })}
  </section>;
}
