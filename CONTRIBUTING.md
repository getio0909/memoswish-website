# Contributing to the Memoswish website

Open a [website issue](https://github.com/getio0909/memoswish-website/issues) for a broken link, unclear step, missing translation, or site bug. Include the affected URL, expected behavior, and the source revision for product corrections.

For changes, bug reports, or feature requests affecting the Memoswish server, app, or in-repo docs, use [GitHub Issues](https://github.com/getio0909/memoswish/issues) or [GitHub Discussions](https://github.com/getio0909/memoswish/discussions) on `getio0909/memoswish` (until the single public-upstream cutover (OPEN7), product code changes land through the single writable upstream rather than direct pull requests on the public code repositories; `memoswish-server` and `memoswish-app` are read-only mirrors). Website-only pull requests are welcome in this repository.

For a pull request, edit both the English page and its Simplified Chinese counterpart under `src/content/docs/zh-cn/`. Keep examples runnable from the stated working directory. Check product claims against the relevant source code, configuration, or command help. Use fictional domains and omit credentials and personal data.

Before opening a pull request, run all local verification checks:

```sh
npm ci
npm run check
npm run build
npm run check:links
npm run check:assets
npm run check:font
```

Preview the affected routes in both themes at a narrow and wide viewport.

Follow the [Code of Conduct](CODE_OF_CONDUCT.md) and report vulnerabilities privately using [SECURITY.md](SECURITY.md). See [SUPPORT.md](SUPPORT.md) and [MAINTAINERS.md](MAINTAINERS.md) for maintenance scope.

Developer Certificate of Origin (DCO) sign-off is voluntary and not required or enforced, and no CLA is required. By submitting a pull request, you agree that your contribution is licensed under the [Apache License 2.0](LICENSE) (section 5, inbound equals outbound).
