# Studio verification

The following checks used the app at [471317a](https://github.com/racxyz/mooknayak-studio/commit/471317a92b3cdcf6d94db8269eec43e93d524e55) served locally in headless Chromium at 1350 × 1020 with external requests blocked.

| Manual input | Observed result |
| --- | --- |
| Hindi demo about Parliament | Ten layouts visible in the [screenshot](designs.jpg) |
| English sample about a bill | Ten layout canvases and a caption containing the headline |
| Marathi sample about a bill | Ten layout canvases and a caption containing the headline |

To repeat, follow the README setup, choose manual entry, select the language, add a sample headline and summary, and upload the bundled photo.jpg. Generate layouts and check the caption. Repeat for each language. Before publishing, inspect text wrapping and verify the exported file separately.

Run `node --test tests/studio.test.cjs` from the repository root for sentence splitting, caption labels, number checks, summary deduplication, service worker assets and extension entry points.

This exercise did not test live imports, external accounts, publishing, AI services or adoption by other newsrooms.
