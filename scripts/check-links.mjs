import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, relative, sep, extname } from 'node:path';
import { parse } from 'parse5';

const dist = resolve('dist');
const site = new URL(process.env.SITE_URL || 'https://getio0909.github.io');
const prefix = '/' + (process.env.BASE_PATH ?? 'memoswish-website').split('/').filter(Boolean).join('/');
const base = prefix === '/' ? '' : prefix;
const documents = new Map();
const errors = new Set();
let checked = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (path.endsWith('.html')) {
      const ids = new Set();
      const links = [];
      const text = (node) => (node.value ?? '') + (node.childNodes || []).map(text).join('');
      function visit(node) {
        // 中文页面里的公用组件也要用中文。
        if (
          relative(dist, path).startsWith('zh-cn' + sep) &&
          node.attrs?.some((a) => a.name === 'class' && a.value.split(/\s+/).includes('download-card')) &&
          !/\p{Script=Han}/u.test(text(node))
        )
          errors.add(relative(dist, path) + ' → download card is not in Chinese');
        for (const { name, value } of node.attrs || []) {
          if (name === 'id') ids.add(value);
          if (['href', 'src', 'poster', 'action'].includes(name)) links.push(value);
          if (name === 'srcset' && !value.startsWith('data:'))
            links.push(...value.split(',').map((item) => item.trim().split(/\s+/)[0]));
          if (
            name === 'content' &&
            node.attrs.some((a) => a.name === 'property' && a.value === 'og:image')
          )
            links.push(value);
        }
        for (const child of node.childNodes || []) visit(child);
      }
      visit(parse(await readFile(path, 'utf8')));
      documents.set(path, { ids, links });
    }
  }
}
await walk(dist);
if (!documents.size) throw new Error('No built HTML found in dist');
for (const [file, { links }] of documents) {
  const page = relative(dist, file).split(sep).join('/');
  const from = new URL(base + '/' + page.replace(/index\.html$/, ''), site);
  for (const link of links) {
    const url = new URL(link, from);
    if (url.origin !== site.origin || !['http:', 'https:'].includes(url.protocol)) continue;
    checked++;
    try {
      const pathname = decodeURIComponent(url.pathname);
      if (pathname !== base && !pathname.startsWith(base + '/'))
        throw new Error('outside configured base');
      let target = resolve(dist, '.' + (pathname.slice(base.length) || '/'));
      if ((await stat(target)).isDirectory()) target = resolve(target, 'index.html');
      if (!(await stat(target)).isFile()) throw new Error('missing file');
      if (
        url.hash &&
        extname(target) === '.html' &&
        !documents.get(target)?.ids.has(decodeURIComponent(url.hash.slice(1)))
      )
        throw new Error('missing fragment');
    } catch (error) {
      errors.add(page + ' → ' + link + ' (' + (error.code || error.message) + ')');
    }
  }
}
if (errors.size) {
  console.error([...errors].join('\n'));
  process.exitCode = 1;
} else {
  console.log('Checked ' + checked + ' internal references across ' + documents.size + ' HTML files.');
}
