import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const SRC = process.argv[2] ?? join(homedir(), 'Documents/Obsidian Vault/personal/career-plan/roadmap.md');
const md = readFileSync(SRC, 'utf8');

// The site is public: employer-internal details stay in the vault.
const REDACT = [
  [/\s*\(dev ч\/SP [^)]*\)/g, ''],
  [/\(Magnus\)/g, ''],
  [/Magnus/g, 'внутренние данные'],
];

const clean = (s) => {
  let t = s
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2')
    .replace(/\[\[([^\]]+)\]\]/g, (_, p) => { const seg = p.split('#')[0].split('/'); const last = seg.pop(); return /^00-index$/.test(last) && seg.length ? seg.pop() : last; })
    .replace(/`([^`]+)`/g, '$1')
    .trim();
  for (const [re, to] of REDACT) t = t.replace(re, to);
  return t.replace(/\s{2,}/g, ' ').replace(/ ,/g, ',').trim();
};

const mermaid = md.match(/```mermaid\n([\s\S]*?)```/)[1];

const nodeMeta = {};
for (const m of mermaid.matchAll(/^\s*([A-Z]\d)\["([^"]+)"\]:::(\w+)/gm)) {
  const parts = m[2].split('<br/>');
  const when = parts.length > 1 ? parts[parts.length - 1] : '';
  nodeMeta[m[1]] = { status: m[3], when };
}

const edges = [];
for (const line of mermaid.split('\n')) {
  if (!line.includes('-->')) continue;
  const ids = line.split('-->').map((x) => x.trim().match(/^([A-Z]\d)\b/)?.[1]);
  for (let i = 0; i + 1 < ids.length; i++) if (ids[i] && ids[i + 1]) edges.push([ids[i], ids[i + 1]]);
}

const branches = [];
let current = null;
for (const line of md.split('\n')) {
  const h = line.match(/^### (.+)/);
  if (h) {
    current = { title: h[1].trim(), nodes: [] };
    branches.push(current);
    continue;
  }
  if (line.startsWith('## ')) current = null;
  const row = current && line.match(/^\|\s*([A-Z]\d) ([^|]+)\|(.+)\|\s*$/);
  if (!row) continue;
  const [learn, source, check, now] = row[3].split('|').map(clean);
  const id = row[1];
  current.nodes.push({
    id,
    title: clean(row[2]),
    learn, source, check, now,
    status: nodeMeta[id]?.status ?? 'todo',
    when: nodeMeta[id]?.when ?? '',
    requires: edges.filter(([, b]) => b === id).map(([a]) => a),
  });
}

const months = [];
const mBlock = md.split('## Порядок по месяцам')[1] ?? '';
for (const line of mBlock.split('\n')) {
  const r = line.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/);
  if (r && !/^-+$/.test(r[1]) && r[1] !== 'Месяц') months.push({ month: clean(r[1]), eng: clean(r[2]), str: clean(r[3]) });
}

const background = [...mermaid.matchAll(/^\s*L\d\["([^"]+)"\]/gm)].map((m) => clean(m[1].replace(/<br\/>/g, ' ')));

const updated = md.match(/^updated: (.+)$/m)?.[1] ?? '';
const data = { updated, branches, months, background };
writeFileSync(new URL('./data.js', import.meta.url), 'window.ROADMAP = ' + JSON.stringify(data, null, 2) + ';\n');
const n = branches.reduce((a, b) => a + b.nodes.length, 0);
console.log(`data.js: ${branches.length} веток, ${n} узлов, ${months.length} месяцев, обновлено ${updated}`);
