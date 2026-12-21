# Snowlight website

A plain static site. There is no build step and nothing to install.

## Run it

```
cd snowlight-site
python3 -m http.server 8000
```

Then open http://localhost:8000.

Opening `index.html` straight from disk also works, but browsers block the check that turns the
Download button on, so the button will stay on "Coming soon". Use the local server above.

## Add the Mac download

1. On your Mac, run `./build-dmg.sh` in the Snowlight project. It makes `dist/Snowlight-0.1.dmg`
   and prints its SHA-256.
2. Copy the DMG into `downloads/` (keep the name `Snowlight-0.1.dmg`).
3. Reload the page. The Download buttons turn on by themselves.
4. Optional: put the size and SHA-256 in `js/config.js` so they show under the button.

## Add the Windows download later

Put the installer in `downloads/` and set the `exe` entry in `js/config.js`:

```js
exe: { url: "downloads/Snowlight-0.1-setup.exe", file: "Snowlight-0.1-setup.exe", version: "0.1", size: "", sha256: "" }
```

Also change the card text in `index.html` that says "Not built yet".

## Put it online

Upload the whole folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, and so on).

## What is where

| File | What it does |
| --- | --- |
| `index.html` | The page |
| `css/styles.css` | All styling |
| `js/config.js` | Download settings: the only file you usually need to edit |
| `js/downloads.js` | Turns the Download buttons on when the file exists |
| `js/hero.js` | Stars in the hero scene |
| `js/demo.js` | The before/after slider |
| `js/snow.js` | The falling snow on the page and the colour picker |
| `downloads/` | Where the DMG and EXE go |
