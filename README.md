# Memoswish website

[简体中文](README.zh-CN.md) · [Project site](https://getio0909.github.io/memoswish-website/)

[![Website CI](https://github.com/getio0909/memoswish-website/actions/workflows/ci.yml/badge.svg)](https://github.com/getio0909/memoswish-website/actions/workflows/ci.yml) [![Deploy website](https://github.com/getio0909/memoswish-website/actions/workflows/deploy.yml/badge.svg)](https://github.com/getio0909/memoswish-website/actions/workflows/deploy.yml) [![License](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE)

The English and Simplified Chinese website for Memoswish, a self-hosted micro-learning app. It has an animated introduction, operator and learner guides, an MCP catalog, and links to the [full Memoswish repository](https://github.com/getio0909/memoswish). Astro renders static HTML, Starlight supplies the docs, Expressive Code renders examples, and Pagefind builds local search indexes. Fonts and images are served with the site.

## Develop and verify

Use Node.js 24 and npm. From this repository:

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro, including the project path. To inspect the production search index and verify types, internal links, fragments, and bundled assets:

```sh
npm run check
npm run build
npm run check:links
npm run check:assets
npm run check:font
npm run preview
```

## Deployment

In the repository's **Settings → Pages**, choose **GitHub Actions**. A push to `main` builds `dist/`, checks links, uploads a Pages artifact and deploys it. The project URL is <https://getio0909.github.io/memoswish-website/>. You can enable private vulnerability reporting in the repository security settings.

For a custom domain at the root, configure the domain and DNS in Pages, then set the repository variables `SITE_URL` to the origin and `BASE_PATH` to `/`. For a local test, export both variables before building, checking links and previewing.

## Content and translations

- `src/pages/` holds the English and Chinese landing routes, which share `src/components/Home.astro` and the card pile in `src/components/Pile.astro`.
- `src/content/docs/` holds the English Markdown. Mirror the same paths under `src/content/docs/zh-cn/`. The nested `docs/` directory maps to the documentation URL section, and project pages sit alongside it.
- `src/components/` and `src/styles/` hold Starlight overrides, layout, fonts and theme tokens. `public/` holds the project mark and social images.
- `astro.config.mjs` defines locales, sidebar groups, search theme integration and deployment paths. `scripts/check-links.mjs` validates the built site.

Titles, tabs and buttons use the app’s handwriting font, LXGW WenKai Lite, cut down to the characters the site shows. When `check:font` names a missing character, run `npm run build && npm run font` and commit the new files. This downloads the full font from the Memoswish repository.

After changing Expressive Code theme options, run `npm run build -- --force` once to refresh the cached rendered Markdown.

To add a guide, create a Markdown file in both language trees, with a translated `title`, `description`, headings and body. Add its English slug once to the matching sidebar group. Use relative links from the published page URL (directory URLs end in a slash). Give fenced code blocks a language and a `title="filename"`. Preview both versions and run the verification commands above.

## Contributing and license

See [contributing](CONTRIBUTING.md), [support](SUPPORT.md), [maintainers](MAINTAINERS.md), the [code of conduct](CODE_OF_CONDUCT.md) and [security reporting](SECURITY.md). Licensed under [Apache-2.0](LICENSE) (see [third-party notices](public/licenses/third-party.txt)). Brand artwork in this repository is under the same license. The license does not grant permission to use the Memoswish name or logo as a trademark (section 6).
