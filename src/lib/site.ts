export const rootPath = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (zh: boolean, path = '') => rootPath + '/' + (zh ? 'zh-cn/' : '') + path;
export const projectRepo = 'https://github.com/getio0909/memoswish';
export const projectApp = 'https://github.com/getio0909/memoswish-app';
export const releaseBadge = '1.4.0';
export const appApk = `${projectApp}/releases/download/v${releaseBadge}/memoswish-${releaseBadge}-community.apk`;
export const appApkSize = '84 MB';
export const publicSignupUrl = 'https://www.nextarete.com/memoswish/signup';
export const nav = [
  ['', 'Home', '首页'],
  ['docs/', 'Docs', '文档'],
  ['download/', 'Download', '下载'],
  ['community/', 'Community', '社区'],
  ['changelog/', 'Changelog', '变更记录'],
];
