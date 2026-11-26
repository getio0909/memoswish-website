import { readFile, readdir } from 'node:fs/promises';
import { extname, relative, resolve, sep } from 'node:path';
import { ident, string, tokenize, tokenTypes, url } from 'css-tree';
import { init, parse as parseModules } from 'es-module-lexer';
import { parse } from 'parse5';

const dist = resolve('dist');
const site = new URL(process.env.SITE_URL || 'https://getio0909.github.io');
const base = (process.env.BASE_PATH ?? '/memoswish-website').split('/').filter(Boolean);
const assetRels = new Set([
  'stylesheet', 'icon', 'apple-touch-icon', 'apple-touch-icon-precomposed',
  'apple-touch-startup-image', 'mask-icon', 'preload', 'modulepreload',
  'prefetch', 'prerender', 'preconnect', 'dns-prefetch', 'manifest',
]);
const assetAttrs = {
  script: ['src', 'href'],
  img: ['src'],
  source: ['src'],
  input: ['src'],
  audio: ['src'],
  video: ['src', 'poster'],
  track: ['src'],
  iframe: ['src'],
  frame: ['src'],
  embed: ['src'],
  object: ['data'],
  body: ['background'],
  table: ['background'],
  td: ['background'],
  th: ['background'],
  image: ['href'],
  use: ['href'],
  feImage: ['href'],
  mpath: ['href'],
};
const svgCssAttrs = [
  'clip-path', 'cursor', 'fill', 'filter', 'marker-end', 'marker-mid', 'marker-start',
  'mask', 'stroke',
];
const errors = new Set();
let checked = 0;
let pages = 0;

function checkUrl(value, from, location) {
  if (value == null) return;
  checked++;
  const target = URL.parse(value, from);
  if (
    target?.protocol === 'data:' || target?.href === 'about:blank' ||
    (target?.origin === site.origin && target.protocol === site.protocol)
  ) return;
  errors.add(location + ' → ' + JSON.stringify(value) + ' (' + (target?.href ?? 'invalid URL') + ')');
}

function* srcsetUrls(value) {
  // 候选 URL 内部可以包含逗号，例如 data URL。URL 后的逗号或描述符后的逗号才分隔候选项。
  while (value) {
    const candidate = /^[,\t\n\f\r ]*([^\t\n\f\r ]+)/.exec(value);
    if (!candidate) return;
    const address = candidate[1];
    yield address.replace(/,+$/, '');
    value = value.slice(candidate[0].length);
    if (!address.endsWith(',')) value = value.replace(/^(?:[^,(]|\([^)]*(?:\)|$))*,?/, '');
  }
}

function checkCss(css, from, location) {
  const tokens = [];
  const t = tokenTypes;
  tokenize(css, (type, start, end) => {
    if (type !== t.WhiteSpace && type !== t.Comment) {
      tokens.push({ type, start, end, value: css.slice(start, end) });
    }
  });
  const functions = [];
  for (const [index, token] of tokens.entries()) {
    const next = tokens[index + 1];
    if (token.type === t.Url) checkUrl(url.decode(token.value), from, location);
    if (token.type === t.AtKeyword && ident.decode(token.value.slice(1)).toLowerCase() === 'import') {
      if (next?.type === t.String) checkUrl(string.decode(next.value), from, location);
    }
    if (token.type === t.Function || token.type === t.LeftParenthesis) {
      const name = ident.decode(token.value.slice(0, -1)).toLowerCase();
      functions.push(name);
      if (name === 'url' && next?.type === t.String) {
        checkUrl(string.decode(next.value), from, location);
      } else if (name === 'url') {
        // 转义的函数名可能由分词器保留为普通函数。
        const close = tokens.slice(index + 1).find(({ type }) => type === t.RightParenthesis);
        checkUrl(url.decode('url(' + css.slice(token.end, close?.start) + ')'), from, location);
      }
    } else if (token.type === t.RightParenthesis) {
      functions.pop();
    } else if (token.type === t.String && ['image-set', '-webkit-image-set'].includes(functions.at(-1))) {
      checkUrl(string.decode(token.value), from, location);
    }
  }
}

function checkJs(source, from, location) {
  const [imports] = parseModules(source, location);
  for (const { specifier } of imports) {
    if (specifier) checkUrl(specifier, from, location + ' import');
  }
}

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

function checkMarkup(source, from, location) {
  const nodes = [...elements(parse(source, { scriptingEnabled: false }))];
  const baseHref = nodes.find(({ tagName, attrs }) =>
    tagName === 'base' && attrs.some(({ name }) => name === 'href'),
  )?.attrs.find(({ name }) => name === 'href').value;
  const documentBase = baseHref === undefined ? from : (URL.parse(baseHref, from) ?? from);
  for (const { tagName, attrs, childNodes, namespaceURI } of nodes) {
    const attr = Object.fromEntries(attrs.map(({ name, value }) => [name, value]));
    const label = location + ' <' + tagName + '>';
    const checkAttr = (name) => checkUrl(attr[name], documentBase, label + ' ' + name);
    for (const name of Object.hasOwn(assetAttrs, tagName) ? assetAttrs[tagName] : []) checkAttr(name);
    if (tagName === 'link' && attr.rel?.toLowerCase().split(/\s+/).some((rel) => assetRels.has(rel))) {
      checkAttr('href');
    }
    const srcset = tagName === 'link' ? attr.imagesrcset : attr.srcset;
    if (srcset && ['img', 'source', 'link'].includes(tagName)) {
      for (const value of srcsetUrls(srcset)) checkUrl(value, documentBase, label + ' srcset');
    }
    if (tagName === 'iframe' && attr.srcdoc) checkMarkup(attr.srcdoc, documentBase, label + ' srcdoc');
    if (attr.style) checkCss(attr.style, documentBase, label + ' style');
    if (namespaceURI === 'http://www.w3.org/2000/svg') {
      for (const name of svgCssAttrs) {
        if (attr[name]) checkCss(attr[name], documentBase, label + ' ' + name);
      }
    }
    const inline = () => childNodes?.map(({ value }) => value ?? '').join('') ?? '';
    if (tagName === 'style') checkCss(inline(), documentBase, label);
    if (tagName !== 'script' || attr.src || attr.href) continue;
    const type = attr.type?.trim().toLowerCase();
    if (type === 'importmap') {
      const { imports = {}, scopes = {} } = JSON.parse(inline());
      for (const mappings of [imports, ...Object.values(scopes)]) {
        for (const specifier of Object.values(mappings)) {
          if (typeof specifier === 'string') checkUrl(specifier, documentBase, label + ' importmap');
        }
      }
    } else if (!type || /^(module|(text|application)\/javascript)$/.test(type)) {
      checkJs(inline(), documentBase, label);
    }
  }
}

await init();
for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
  const extension = extname(entry.name).toLowerCase();
  if (!entry.isFile() || !['.html', '.svg', '.css', '.js', '.mjs'].includes(extension)) continue;
  const file = resolve(entry.parentPath, entry.name);
  const path = relative(dist, file).split(sep).join('/');
  const from = new URL('/' + [...base, path.replace(/(^|\/)index\.html$/, '$1')].join('/'), site);
  const source = await readFile(file, 'utf8');
  if (extension === '.html') pages++;
  if (extension === '.html' || extension === '.svg') checkMarkup(source, from, path);
  else if (extension === '.css') checkCss(source, from, path);
  else checkJs(source, from, path);
}

if (!pages) throw new Error('No built HTML found in dist');
if (errors.size) {
  console.error([...errors].join('\n'));
  process.exitCode = 1;
} else {
  console.log('Checked ' + checked + ' asset references across ' + pages + ' HTML files and built SVG, CSS, and JS.');
}
