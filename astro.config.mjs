import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const site = process.env.SITE_URL || 'https://getio0909.github.io';
const base = '/' + (process.env.BASE_PATH ?? '/memoswish-website').split('/').filter(Boolean).join('/');
const asset = (name) => new URL(base.replace(/\/$/, '') + '/' + name, site).href;
const group = (label, zh, items) => ({ label, translations: { 'zh-CN': zh }, items });
const overrides = [
  'Head',
  'Header',
  'PageFrame',
  'TwoColumnContent',
  'Sidebar',
  'PageTitle',
  'Pagination',
  'EditLink',
];
export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'Memoswish',
      disable404Route: true,
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' }, 'zh-cn': { label: '简体中文', lang: 'zh-CN' } },
      favicon: '/favicon.svg',
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: asset('social.png') } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: asset('apple-touch-icon.png') } },
      ],
      editLink: { baseUrl: 'https://github.com/getio0909/memoswish-website/edit/main/' },
      customCss: ['./src/styles/docs.css'],
      components: Object.fromEntries(overrides.map((name) => [name, './src/components/' + name + '.astro'])),
      sidebar: [
        group('Start here', '入门', ['docs', 'docs/quick-start']),
        group(
          'Self-hosting',
          '自托管',
          [
            'install-server',
            'compose',
            'configuration',
            'postgresql',
            'https',
            'speech',
            'backup',
            'upgrading',
          ].map((s) => 'docs/' + s),
        ),
        group(
          'Using the app',
          '使用客户端',
          ['android', 'connect', 'study', 'decks', 'scheduling'].map((s) => 'docs/' + s),
        ),
        group(
          'AI agents',
          'AI 接入',
          ['mcp', 'tokens', 'tools'].map((s) => 'docs/' + s),
        ),
        group(
          'Reference',
          '参考',
          ['cli', 'http', 'privacy'].map((s) => 'docs/' + s),
        ),
        group('Project', '项目', ['download', 'community', 'changelog']),
      ],
      expressiveCode: {
        themes: ['github-dark', 'github-light'],
        styleOverrides: {
          borderWidth: '0px',
          borderRadius: '5px',
          codeBackground: 'var(--strip)',
          codeFontFamily: 'var(--mono)',
          codeFontSize: '0.84rem',
          frames: {
            frameBoxShadowCssValue: 'none',
            terminalBackground: 'var(--strip)',
            terminalTitlebarBackground: 'var(--tab)',
            terminalTitlebarBorderBottomColor: 'transparent',
            terminalTitlebarForeground: 'var(--ink)',
            terminalTitlebarDotsOpacity: '0',
            editorActiveTabBackground: 'var(--tab)',
            editorActiveTabForeground: 'var(--ink)',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'transparent',
            editorTabBarBackground: 'var(--tab)',
            editorTabBarBorderBottomColor: 'transparent',
          },
        },
      },
    }),
  ],
});
