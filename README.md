# AI Translation Management UI: i18n JSON Grid Sketch

Localization workflow sketch for Next.js: upload an English i18n JSON file, review five language columns in a grid, edit cells, and download locale files.

Full write-up: https://muhammadrauf.com/ai-translation-management-ui-i18n-json/

## Honest scope, read first

Checked on 2026-12-27 by static trace. Dependencies, the app, and the model were not run. There are no tests.

The application cannot assemble as committed: no root layout, global stylesheet, Tailwind or PostCSS configuration, TypeScript configuration for the component alias, lockfile, public folder, environment example, or tests, the component barrel file is empty, and the translation route, page, and export button contain escaped template literals. Treat this as workflow sketch material to copy into a real application.

Nested JSON is flattened to dotted keys for the grid and exported flat. The original nested shape is never rebuilt, empty objects vanish, dotted keys can collide with nested paths, and array, number, boolean, and null values are treated like row strings without type checks.

Placeholder safety is a prompt instruction, not validation. Nothing compares placeholder names or counts, ICU plural or select structure, number or date formats, glossary terms, or length limits after translation.

Failures are quiet. A failed language is skipped or logged to the console, progress still reaches one hundred, and the status bar still says Translation Complete. Export fills empty cells with English, so a failed run can produce plausible locale files that are mostly English. Without a model key, mock mode prefixes strings with a language tag and shows no demo label in the interface.

Each language sends the whole file in one model request, with no chunking, caching, deduplication, resume, or import of existing translations. The route is open, with no authentication, rate limit, input size cap, server side language allowlist, or privacy notice, and provider errors return raw. README zip export does not exist; export fires five separate downloads.

## What exists

- JSON file uploader with drag and drop shape
- Flattening of nested objects into grid rows
- AG Grid review surface with pinned keys and editable target columns
- Sequential translation calls for Spanish, French, German, Japanese, and Chinese
- Per language JSON download with English fallback for empty cells

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Translation-Management-UI.git
cd AI-Translation-Management-UI
npm install
npm run dev
```

The documented start will fail as committed. Copy the components into a real Next.js application first, supply the shell and configuration, and add structure preservation plus message validation before production use.

## Build order

1. Assemble the app: layout, styles, configuration, lockfile, environment example, runnable start.
2. Preserve structure, detect dotted key collisions, keep types, rebuild nested output, round trip test.
3. Validate placeholders and ICU structure, block silent English fallback.
4. Import existing locales, translate only new or changed keys, translation memory and glossary.
5. Chunk large files, cache identical strings, resume, per language and per key failure reporting.
6. Label mock output, never report complete after a failed language.
7. Review states, assignee, comments, length warnings, audit trail.
8. Authenticated route, rate limits, input caps, language allowlist, typed errors, privacy notice.
9. Proper locale variants including right to left, one zip export with manifest.
10. Tests for round trips, collisions, placeholders, plurals, empty cells, provider failure, mock mode, oversized files.

## Testing

Needed coverage: nested round trip, dotted key collision, placeholder and ICU validation, empty cell export, failed language status, mock labelling, and oversized file chunking.

## Limitations

- Cannot assemble as committed, missing shell and configuration
- Export flattens nested structure and fills empty cells with English
- Placeholder and ICU safety unverified, no glossary or translation memory
- Failed languages still report Translation Complete, mock output unlabelled
- Whole file per request, no chunking, existing translations never imported
- Open route, raw provider errors, no zip export despite README claim

## Contributing

See CONTRIBUTING.md. Synthetic string catalogues only.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file, unchanged.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
