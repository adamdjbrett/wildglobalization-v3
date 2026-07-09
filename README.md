# Wild Globalization v3

Static Eleventy site for Wild Globalization.

## Requirements

- Node.js 20+
- npm

## Commands

```bash
npm ci
npm run dev
npm run build
```

`npm run build` writes the production site to `_site/`.

## Layout

```text
.github/workflows/   GitHub Actions deploy workflow
src/_data/           site settings and navigation data
src/_includes/       Nunjucks layouts
src/assets/          CSS, JavaScript, images
src/content/         pages, blog posts, feeds, robots, sitemap
```

Generated and local-only files stay out of git: `_site/`, `node_modules/`, `.cache/`, `.env`, `.DS_Store`, logs, and private document drafts.

## Deploy

Pushes to `main` deploy `_site/` by FTP. Manual deploys are available from the `Deploy` workflow in GitHub Actions.

Required repository secrets:

- `FTP_SERVER`
- `FTP_USERNAME`
- `FTP_PASSWORD`

Optional repository secret:

- `FTP_SERVER_DIR` defaults to `/`

## License

MIT. See [LICENSE](LICENSE).
