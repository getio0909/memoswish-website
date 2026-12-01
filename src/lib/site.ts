export const rootPath = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (zh: boolean, path = '') => rootPath + '/' + (zh ? 'zh-cn/' : '') + path;
export const projectRepo = 'https://github.com/getio0909/memoswish';
export const releaseBadge = '1.0-rc';
export const releaseStage = (zh: boolean) => (zh ? '1.0 候选版' : '1.0 release candidate');
export const nav = [
  ['', 'Home', '首页'],
  ['docs/', 'Docs', '文档'],
  ['download/', 'Download', '下载'],
  ['community/', 'Community', '社区'],
  ['changelog/', 'Changelog', '变更记录'],
];
