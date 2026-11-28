import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { homedir } from 'node:os';
import { join } from 'node:path';

const SRC = process.argv[2] ?? join(homedir(), 'Documents/Obsidian Vault/personal/career-plan/roadmap.md');
const md = readFileSync(SRC, 'utf8');

// The site is public: employer-internal details stay in the vault.
const REDACT = [
  [/\s*\(dev ч\/SP [^)]*\)/g, ''],
  [/\s*\(Magnus\)/g, ''],
  [/Magnus/g, 'внутренние данные'],
];

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const wikiText = (target, alias) => {
  if (alias) return alias;
  const seg = target.split('#')[0].split('/');
  const last = seg.pop();
  return /^00-index$/.test(last) && seg.length ? seg.pop() : last;
};

// Markdown inline → safe HTML: links, `code`, wiki-links as plain text.
const inline = (s) => {
  let t = s.trim();
  for (const [re, to] of REDACT) t = t.replace(re, to);
  t = t.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, a, b) => wikiText(a, b));
  const links = [];
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, text, url) => {
    links.push(`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`);
    return `\u0000${links.length - 1}\u0000`;
  });
  t = esc(t).replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\u0000(\d+)\u0000/g, (_, i) => links[+i]);
  return t.replace(/\s{2,}/g, ' ').replace(/ ,/g, ',');
};

// Raw text: the page escapes it on render.
const plain = (s) => inline(s).replace(/<[^>]+>/g, '').replace(/&(lt|gt|quot|amp);/g, (_, e) => ({ lt: '<', gt: '>', quot: '"', amp: '&' })[e]);

const mermaid = md.match(/```mermaid\n([\s\S]*?)```/)[1];

const nodeMeta = {};
for (const m of mermaid.matchAll(/^\s*([A-Z]\d)\["([^"]+)"\]:::(\w+)/gm)) {
  const parts = m[2].split('<br/>');
  nodeMeta[m[1]] = { status: m[3], when: parts.length > 1 ? parts[parts.length - 1] : '' };
}

const edges = [];
for (const line of mermaid.split('\n')) {
  if (!line.includes('-->')) continue;
  const ids = line.split('-->').map((x) => x.trim().match(/^([A-Z]\d)\b/)?.[1]);
  for (let i = 0; i + 1 < ids.length; i++) if (ids[i] && ids[i + 1]) edges.push([ids[i], ids[i + 1]]);
}

const section = md.split('## Узлы')[1].split('\n## ')[0];
const branches = [];
for (const bChunk of section.split(/^### /m).slice(1)) {
  const [bTitle, ...rest] = bChunk.split('\n');
  const branch = { title: bTitle.trim(), nodes: [] };
  for (const nChunk of rest.join('\n').split(/^#### /m).slice(1)) {
    const head = nChunk.split('\n')[0].match(/^([A-Z]\d)\s*·\s*(.+)$/);
    if (!head) continue;
    const [, id, title] = head;
    const list = (label) => {
      const block = nChunk.split(`**${label}**`)[1];
      if (!block) return [];
      const items = [];
      for (const line of block.split('\n').slice(1)) {
        if (/^\s*-\s+/.test(line)) items.push(line.replace(/^\s*-\s+/, ''));
        else if (line.trim()) break;
      }
      return items;
    };
    const field = (label) => nChunk.match(new RegExp(`\\*\\*${label}:\\*\\*\\s*(.+)`))?.[1] ?? '';
    branch.nodes.push({
      id,
      title: plain(title),
      learn: list('Что выучить').map((x) => {
        const m = x.match(/^([^:]{2,40}):\s+(.+)$/);
        return m ? { label: plain(m[1]), text: inline(m[2]) } : { label: '', text: inline(x) };
      }),
      sources: list('Источники').map(inline),
      check: inline(field('Пройдено, когда')),
      now: inline(field('Сейчас')),
      status: nodeMeta[id]?.status ?? 'todo',
      when: nodeMeta[id]?.when ?? '',
      requires: edges.filter(([, b]) => b === id).map(([a]) => a),
    });
  }
  branches.push(branch);
}

const months = [];
const mBlock = md.split('## Порядок по месяцам')[1] ?? '';
for (const line of mBlock.split('\n')) {
  const r = line.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/);
  if (r && !/^-+$/.test(r[1]) && r[1] !== 'Месяц') months.push({ month: plain(r[1]), eng: plain(r[2]), str: plain(r[3]) });
}

const track = [];
const tBlock = (md.split('## Карьерный трек')[1] ?? '').split('\n## ')[0];
for (const line of tBlock.split('\n')) {
  const r = line.match(/^\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*$/);
  if (r && !/^-+$/.test(r[1]) && r[1] !== 'Когда') track.push({ when: plain(r[1]), step: plain(r[2]), where: plain(r[3]), cond: plain(r[4]) });
}

const background =[...mermaid.matchAll(/^\s*L\d\["([^"]+)"\]/gm)].map((m) => plain(m[1].replace(/<br\/>/g, ' ')));

const updated = md.match(/^updated: (.+)$/m)?.[1] ?? '';
const data = { updated, track, branches, months, background };
const js = 'window.ROADMAP = ' + JSON.stringify(data, null, 2) + ';\n';
writeFileSync(new URL('./data.js', import.meta.url), js);
// Pages caches data.js for 10 min; a content hash in the URL makes a new index.html fetch the matching data.
const v = createHash('sha256').update(js).digest('hex').slice(0, 10);
const indexUrl = new URL('./index.html', import.meta.url);
const html = readFileSync(indexUrl, 'utf8');
const nextHtml = html.replace(/<script src="data\.js(\?v=[0-9a-f]+)?"><\/script>/, `<script src="data.js?v=${v}"></script>`);
if (nextHtml === html && !html.includes(`data.js?v=${v}`)) throw new Error('index.html: тег data.js не найден');
writeFileSync(indexUrl, nextHtml);
const nodes = branches.flatMap((b) => b.nodes);
const empty = nodes.filter((n) => !n.learn.length || !n.sources.length || !n.check || !n.now).map((n) => n.id);
if (!track.length) throw new Error('roadmap.md: таблица «Карьерный трек» не найдена');
console.log(`data.js: ${track.length} шагов трека, ${branches.length} веток,${nodes.length} узлов, ${months.length} месяцев, обновлено ${updated}`);
if (empty.length) {
  console.error(`Пустые блоки у узлов: ${empty.join(', ')}`);
  process.exit(1);
}
