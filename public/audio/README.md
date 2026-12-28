# Drop-In Real Engine Audio Samples (`public/audio/`)

`AudioEngine.ts` runs its upgraded procedural Web Audio synth (waveshaper exhaust saturation, cylinder-order harmonics, turbo spool whistle, downshift rev-match blip, lift-off crackle, shoulder rumble strip) with **zero 404 requests** when this folder is empty.

## Recommended sample pack (optional upgrade)

To swap in real recorded engine loops later, add seamless mono `.ogg` / `.mp3` loops here:
- `idle.ogg` — warm idle loop (~850–1000 RPM)
- `low.ogg` — on-load ~2500 RPM loop
- `mid.ogg` — on-load ~4800 RPM loop
- `high.ogg` — on-load ~7200 RPM scream loop
- `offload.ogg` — coast/deceleration burble
- `turbo_bov.ogg` — short blow-off valve flutter (< 0.5s)

Keep each file under **250 KB** (mono, 44.1 kHz, trimmed at zero-crossings) so mobile load stays instant.
