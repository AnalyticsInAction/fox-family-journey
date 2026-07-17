# The Fox Family Journey

An interactive, evidence-led family-history journey from Birmingham iron merchants through Birkenhead, Manila, Legaspi and the Isle of Man.

The public site deliberately ends with Lawrence “Ren” Fox. Lawrence and Kay’s children and all later descendants remain private and must not be named in public content, repository fixtures, tests or search queries.

## Local development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run build
node --test tests/rendered-html.test.mjs
npm run export:github-pages
```

The GitHub Actions workflow publishes the static export to GitHub Pages after changes reach `main`.

## Evidence model

Story text distinguishes documented facts, strong inferences and open questions. The working evidence register and full research dossiers are maintained privately outside this public website repository.

## Map credit

The world base map is derived from Natural Earth data and made available through Wikimedia Commons in the public domain.
