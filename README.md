# The Mooknayak Studio

[Open the studio](https://racxyz.github.io/mooknayak-studio/) · [Try a sample](#try-a-story) · [Contribute](CONTRIBUTING.md) · [Report a security issue](SECURITY.md)

Turn one Hindi, English or Marathi article into **ten social graphics** with editable captions, summaries and hashtags. The studio runs in the browser and is tailored to [The Mooknayak](https://www.themooknayak.com/).

![Hindi demo showing ten layouts for a sample explainer about Parliament](docs/designs.jpg)

## Try a story

1. Open the studio and choose **नई खबर** for manual entry. Enter a headline and summary, select a language and choose a photo you can publish.
2. Select **दस डिज़ाइन तैयार करें**. Compare the ten layouts and adjust the crop, headline or text size.
3. Check names, numbers, quotations and image rights against the original. Review the caption before downloading a graphic or sharing it on WhatsApp.

**हिंदी में शुरुआत** — अपनी खबर का शीर्षक और सार लिखें। तस्वीर चुनें और दस डिज़ाइनों में से अपनी पसंद का ग्राफ़िक डाउनलोड करें।

<details>
<summary>View the starting screen</summary>

![The studio home screen with the bundled example](docs/start.jpg)

</details>

## Why this tool exists

A small editorial desk may need to prepare the same report for several social channels. Studio keeps the headline, image and source together while editors compare layouts. It selects the edition’s logo and source address for stories from The Mooknayak. Other publishers would need to adapt the branding and import rules.

**Reproducible example** — Use the bundled photo and the sample headline “डेमो | संसद में विधेयक से कानून बनने तक क्या होता है?” to reproduce the layout above. The screenshots show sample material. For the first documented release, manual entry was checked in Chromium across all three languages. See [verification notes](docs/checks.md).

## Run locally

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/racxyz/mooknayak-studio.git
cd mooknayak-studio
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/) and use manual entry or paste text. The Chrome helper connects to the hosted pages listed in `manifest.json`. Review permissions before loading it. Site restrictions can prevent automatic imports.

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

- `updates.js`, `version.json` – the notice that offers a new version when the studio opens

Finish every change with `node release.mjs 4.6.0 "क्या बदला"`. It raises the version in all files. Without it, people who already use the studio keep the old copy. The lines in quotes are what they see in the notice.
When a file is added, list it in `sw.js` and in `actions.getHelper` in `helper.js`.

## Brand colours
Navy `#304862`, red `#a72822`, and white. `NAVY` and `RED` at the top of `design.js` set them for all ten designs.

## Maintenance

[**Rajan Chaudhary**](https://github.com/racxyz) · Journalist, author and Assistant Editor at The Mooknayak

Run `node --test tests/studio.test.cjs` from the repository root with Node.js 20 or later. See [contribution guidance](CONTRIBUTING.md) for review and release checks.

### Roadmap

- Add multilingual fixtures for long headlines and mixed-script text.
- Check text wrapping on narrow screens and improve keyboard navigation.
- Separate publisher branding from layout code for easier configuration.

## License and credits

The original Studio code, tests and documentation text are available under the [MIT License](LICENSE). Keep the copyright and permission notices with copies or substantial portions of the software.

The license excludes The Mooknayak’s logos, brand assets, photographs, screenshots and editorial content. It grants no trademark rights. Use your own branding and media unless you have permission to use those assets.

Third-party components retain their own licenses. See the [Noto font notices](fonts.txt), [Lucide notices](lucide.txt) and the JSZip notice in `zip.js`.
