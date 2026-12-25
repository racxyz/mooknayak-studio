# The Mooknayak Studio

Live: https://racxyz.github.io/mooknayak-studio/

Turns a story from the Hindi, English or Marathi site into ten branded graphics with captions and hashtags.

## Getting a story in
themooknayak.com does not let other sites read its pages, and it shows a Cloudflare check. So the story is read in the editor's own browser:

1. **Bookmark button** ("स्टूडियो में भेजें"): open a story, click the bookmark. Set up from the ⚡ button in the studio.
2. **Chrome helper**: load this folder (or the ZIP from the ⚡ panel) at `chrome://extensions` → Load unpacked. Then pasting a link is enough.
3. Copy and paste the story text.

## Files
- `caption.js` – the summary, the captions and the brief for an AI
- `design.js` – the ten layouts
- `logo.png` (Hindi), `logo-en*.png`, `logo-mr*.png` – picked by the story's site; `-color` is for light backgrounds
- `publish.js` – publishing centre and WhatsApp centre
- `helper.js` – bookmark button and helper download
- `reader.js`, `media.js`, `paste.js`, `auto.js` – reading a story
- `extension.js`, `bridge.js`, `manifest.json` – Chrome helper

When a file changes, raise the `?v=` number in `index.html` and `key` in `sw.js`, so browsers do not mix old and new files.
When a file is added, list it in `sw.js` and in `actions.getHelper` in `helper.js`.

## Brand colours
Navy `#304862`, red `#a72822`, and white. `NAVY` and `RED` at the top of `design.js` set them for all ten designs.
