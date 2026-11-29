# Night Run: Tamil Nadu

Standalone version; extract in a new directory. Run `python -m http.server 8000 --bind 127.0.0.1` there and open `http://localhost:8000`. WebGL 2 and an internet connection to jsDelivr are required (Three.js is imported from the CDN). No asset pack is required.

## Drive

WASD/arrows, Space handbrake, C camera, R reset, Escape menu. The car starts on the left side of a northbound city street. The north road from the central junction leads to the forest; the airport is east of the city near the airport sign. Touch controls are provided. This is a fictional map, not a street-for-street copy of Coimbatore.

## Cars

The bundled car is an original, Aventador-inspired procedural model, not official Lamborghini geometry. All four tires spin, front wheels steer at different angles based on turn radius, and the body pitches, rolls, and responds to speed bumps. The physics are tuned for a game, not for engineering simulation. Traffic follows fixed loops and has simple proximity braking, not full intersection rules.

To use your own licensed model, click **Import Aventador GLB** on the menu. Prepare a self-contained uncompressed GLB (embedded textures), with +Y up, front along −Z, and left along −X. The car body and the wheels must be separate; keep each tire and rim under one node, named exactly `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, and `Wheel_RR`. The game sets pivots from wheel geometry bounds and scales the model to a nominal length of 4.62 scene meters. Keep brake calipers out of the spinning parts. Do not export a merged wheel/body mesh, Draco or meshopt-compressed geometry, or KTX2 textures; this loader does not configure those decoders. The local GLB is not uploaded or persisted. If import fails, the existing car is retained. Third-party Lamborghini files are not included.

## Files

- `index.html` and `style.css`: HUD, menu, minimap, keyboard and touch UI.
- `car.js`: original car mesh, wheel animation, and GLB rigging.
- `scene.js`: roads, procedural textures, Tamil/English signs, shops, traffic props, trees and airport scenery.
- `game.js`: driving, traffic, camera, collisions and renderer.

No commercial textures or model downloads are bundled. The visual style is a lightweight browser simulation, not a photorealistic asset pack.
