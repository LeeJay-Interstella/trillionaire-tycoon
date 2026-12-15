# Source

The game ships as one page, `index.html` at the repo root, built and minified from the readable files here. Edit these files, not `index.html`.

| File | What it is |
|---|---|
| `base.html` | The game: markup, styles and script |
| `mentor.js`, `mentor.css` | Mr Tycoon, the mentor and tutorial |
| `raid.js`, `raid.css` | The raid feature |
| `build.py` | Puts it all together into `index.html` and `version.json` |
| `min.js`, `package.json` | Minifies the built page (Terser for scripts, CSSO for styles) |

## Building

Once: `cd src && npm install`

From the repo root:

- Preview (`visual` branch): `python3 src/build.py 2026121520 --visual`
- Live (`main` branch): `python3 src/build.py 2026121520`
- Add `--test` for a local `test.html`; add `--no-min` to skip minifying.

Commit `index.html` and `version.json` together. The update check reads `version.json`, so a higher build number there is what makes players see "Update ready".
