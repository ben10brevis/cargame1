# Night Run: Open World

A standalone replacement for the earlier Night Run prototype. Extract into a new folder. Start the local server from that folder:

```
python -m http.server 8000 --bind 127.0.0.1
```

Open `http://localhost:8000` in a browser with WebGL 2 support. The app imports Three.js from jsDelivr, so it needs internet access unless you vendor the library locally. No npm step is required.

## Drive

- WASD or arrows: throttle, steering, and brake/reverse. Hold brake after stopping to reverse.
- Space: handbrake. C: cycle chase, elevated, and hood cameras. R: reset. Esc: pause/resume.
- On-screen controls are available on touch devices. Click Sound off to enable synthesized engine audio.
- The spawn point is downtown. The airport is to the east (right on the minimap); the forest reserve is to the north (top). The airport is a fictional free-drive area.

## Assets and limits

`assets.js` generates cars, parked aircraft, procedural textures, and engine audio. `game.js` builds the map, facades and window strips, forest, roads, terminal, hangars, control tower, signs, and runway. The ZIP contains the source for these assets rather than heavyweight binary models. The release does not contain a 500 MB pack or retain the earlier prototype's texture-pack checkbox. It is a stylized driving sandbox, not a photorealistic simulator. Civilian vehicles follow fixed loops and slow for nearby vehicles; it does not implement traffic lights, intersection priority, pedestrians, or aircraft movement.

To add a premium pack later, replace the generated meshes with licensed GLB models, add material textures and recorded audio, and load districts or vehicle sets on demand rather than forcing a 500 MB startup download.
