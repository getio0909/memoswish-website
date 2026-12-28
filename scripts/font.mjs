// 手写字体的完整文件有 13 MB。网站只带标题、标签和按钮里用到的字。
//   npm run font          按 dist 里的页面重新生成字体（先 npm run build）
//   npm run check:font    检查页面里的手写字是否都在字体里
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { relative, resolve, sep } from 'node:path';
import { parse } from 'parse5';

const source =
  'https://raw.githubusercontent.com/getio0909/memoswish/v1.8.0/apps/mobile/assets/fonts/LXGWWenKaiLite-Medium.ttf';
const sha256 = 'a96651cef10d5a3f51c03db298d09e485f0f0c093b4a59364667b5009becdbf7';
const dist = resolve('dist');
const cssFile = resolve('src/styles/written.css');
const headings = new Set(['h1', 'h2', 'h3']);

// 英文、西文重音字母、拼音声调和常用标点。
const range = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i)).join('');
const latin = range(0x20, 0x7e) + range(0xa0, 0xff) + 'āēīōūǎěǐǒǔǖǘǚǜ–—‘’“”…·←→↑↓↗×';

function collect(node, written, into) {
  if (['code', 'pre', 'script', 'style', 'svg'].includes(node.tagName)) return;
  const classes = node.attrs?.find(({ name }) => name === 'class')?.value.split(/\s+/) ?? [];
  if (classes.includes('sr-only')) return;
  const inside =
    written ||
    headings.has(node.tagName) ||
    ['written', 'starlight-aside__title'].some((name) => classes.includes(name));
  if (inside && node.value) for (const char of node.value) if (char.trim()) into.add(char);
  for (const child of node.childNodes ?? []) collect(child, inside, into);
}

const pages = new Map();
for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
  const file = resolve(entry.parentPath, entry.name);
  const chars = new Set();
  collect(parse(await readFile(file, 'utf8')), false, chars);
  pages.set(relative(dist, file).split(sep).join('/'), chars);
}
if (!pages.size) throw new Error('No built HTML found in dist');

const all = (test) => new Set([...pages].filter(([page]) => test(page)).flatMap(([, chars]) => [...chars]));
const without = (set, ...others) =>
  [...set]
    .filter((char) => !others.some((other) => other.has(char)))
    .sort()
    .join('');

if (process.argv.includes('--check')) {
  const css = await readFile(cssFile, 'utf8');
  const covered = new Set();
  for (const [, from, to] of css.matchAll(/U\+([0-9A-F]+)(?:-([0-9A-F]+))?/g)) {
    for (let code = parseInt(from, 16); code <= parseInt(to ?? from, 16); code++)
      covered.add(String.fromCodePoint(code));
  }
  const missing = [...pages]
    .map(([page, chars]) => [page, without(chars, covered)])
    .filter(([, chars]) => chars);
  for (const [page, chars] of missing) console.error(page + ' → ' + chars);
  if (missing.length) {
    console.error(
      'These characters are missing from the handwritten font. Run: npm run build && npm run font',
    );
    process.exitCode = 1;
  } else console.log('The handwritten font covers all ' + pages.size + ' pages.');
} else {
  const { default: subsetFont } = await import('subset-font');
  const response = await fetch(source);
  if (!response.ok) throw new Error(source + ' → ' + response.status);
  const font = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(font).digest('hex') !== sha256)
    throw new Error('The downloaded font is not the expected file');

  // 分成三份，浏览器只下载当前页面用到的：西文、中文首页和各页共用的字、其余中文标题。
  const base = new Set(latin + without(all((page) => !page.startsWith('zh-cn/'))));
  const common = without(
    new Set([...all((page) => /^zh-cn\/(index|404\/index)\.html$/.test(page)), ...shared()]),
    base,
  );
  const rest = without(
    all(() => true),
    base,
    new Set(common),
  );
  const parts = { latin: [...base].sort().join(''), zh: common, 'zh-docs': rest };
  let css = '/* 由 npm run font 生成，请勿手改。 */\n';
  for (const [name, text] of Object.entries(parts)) {
    const data = await subsetFont(font, text, { targetFormat: 'woff2', noHinting: true });
    await writeFile(resolve('src/fonts', 'wenkai-' + name + '.woff2'), data);
    css += `@font-face {
  font-family: 'LXGW WenKai Lite';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('../fonts/wenkai-${name}.woff2') format('woff2');
  unicode-range: ${ranges(text)};
}
`;
    console.log(name + ': ' + [...text].length + ' characters, ' + Math.round(data.length / 1024) + ' KB');
  }
  await writeFile(cssFile, css);
}

// 所有中文文档页都有的字：页头标签和侧边栏。
function shared() {
  const docs = [...pages].filter(([page]) => page.startsWith('zh-cn/docs/')).map(([, chars]) => chars);
  return docs.length ? [...docs[0]].filter((char) => docs.every((chars) => chars.has(char))) : [];
}

function ranges(text) {
  const codes = [...new Set([...text].map((char) => char.codePointAt(0)))].sort((a, b) => a - b);
  const out = [];
  for (const code of codes) {
    const last = out.at(-1);
    if (last && code === last[1] + 1) last[1] = code;
    else out.push([code, code]);
  }
  const hex = (code) => code.toString(16).toUpperCase();
  return out.map(([a, b]) => 'U+' + hex(a) + (b > a ? '-' + hex(b) : '')).join(', ');
}
