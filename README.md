# Night Run

A playable 3D driving prototype, not a photorealistic game or a finished racing title. Cars, terrain and scenery are generated in JavaScript. No audio or third-party art is bundled. The browser retrieves Three.js from jsDelivr.

## Run

1. Extract the ZIP. Open a terminal in the extracted folder.
2. Run `python -m http.server 8000 --bind 127.0.0.1` (use `python3` if needed).
3. Open `http://localhost:8000` in a WebGL-capable browser. Internet access is required for the CDN import. Click Start drive with HD unchecked.

## Install your own HD textures

`assets.json` starts empty. Host your licensed JPG/PNG/WebP textures alongside the site, or use a host that permits cross-origin fetches. Example manifest (replace paths and bytes with actual values):

```json
{"textures":[
  {"url":"assets/asphalt.jpg","material":"asphalt","bytes":123456,"repeat":[2,100]},
  {"url":"assets/grass.jpg","material":"grass","bytes":234567,"repeat":[80,80]},
  {"url":"assets/paint.jpg","material":"paint","bytes":345678,"repeat":[1,1]}
]}
```

Select HD before starting. The loader streams progress, decodes the images, and attempts to cache them locally. Change the asset URL when publishing a new version. The built-in loader supports three color-map slots; don't add duplicate entries to pad the download. A production pack around 500 MB needs more content and corresponding loader/game work: stream vehicle models, environments and sounds as needed rather than decoding 500 MB of textures up front. For a mandatory pack after you have configured it, mark the checkbox checked and disabled in index.html. The ZIP itself does not contain the pack.
