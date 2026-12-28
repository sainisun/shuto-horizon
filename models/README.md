# Drop-In 3D Supercar Models (`public/models/`)

`VehicleLoader.ts` already includes `GLTFLoader` and reads `"glbPath"` from `src/config/cars.json`.

## How to add a real futuristic supercar

1. Export or obtain a licensed, low-poly/optimized `.glb` (Draco or Meshopt compressed, target **< 2 MB**, < 60k tris for Android 60 FPS).
2. Save it here, e.g. `public/models/veyra_w16.glb`.
3. Update `src/config/cars.json` for that car:
   ```json
   "glbPath": "./models/veyra_w16.glb"
   ```
4. Match (or update in `cars.json` `"nodes"`) the expected mesh/material names:
   - Material: `BodyPaint`
   - Wheels: `Wheel_FL`, `Wheel_FR`, `Wheel_RL`, `Wheel_RR`
   - Steering wheel: `SteeringWheel`
   - Lights: `Headlights`, `BrakeLights`

If `"glbPath"` is empty (`""`) or fails to load, the game falls back cleanly to its procedural car rig with zero crashes.
