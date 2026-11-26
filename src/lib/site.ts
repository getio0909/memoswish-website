export const rootPath = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (zh: boolean, path = '') => rootPath + '/' + (zh ? 'zh-cn/' : '') + path;
export const repo = (name: 'server' | 'app' | 'website') =>
  'https://github.com/getio0909/memoswish-' + name;
export const nav = [
  ['', 'Home', '首页'],
  ['docs/', 'Docs', '文档'],
  ['download/', 'Download', '下载'],
  ['community/', 'Community', '社区'],
  ['changelog/', 'Changelog', '变更记录'],
];
