# Working on Studio

Start with the [local setup](README.md#run-locally). Use fictional or already published material that you have permission to use.

## Report a bug

Search existing issues first. Include the browser, device, language, steps, expected result and actual result. For a layout bug, include a cropped screenshot with private information removed. Follow [SECURITY.md](SECURITY.md) for sensitive reports.

## Propose a change

1. Keep the change focused. For new workflows, describe the editorial problem in an issue first.
2. Run `node --test tests/studio.test.cjs` from the root using Node.js 20+. Add a regression test for a bug when possible.
3. Follow the [manual checks](docs/checks.md). Compare Hindi, Marathi and English layouts if rendering changes. Check the source link, attribution and line breaks.
4. For runtime assets, run `node release.mjs` and update the offline file list as described in the README. Keep the Chrome helper bundle in sync.
5. Describe the change, checks performed and any remaining limitations in the pull request. Include before and after screenshots for visual changes.

## Release checklist

Review the diff, rerun checks on the target commit and document known limitations. Tag the tested commit and summarize user-visible changes. `release.mjs` also raises the extension version, because the helper bundle contains the same files.
