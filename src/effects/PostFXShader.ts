/**
 * Custom cinematic post-processing shader pass:
 * - High-speed & Nitro chromatic aberration (subtle RGB edge split)
 * - Filmic saturation / contrast grading tuned per biome
 * - Dynamic speed vignette & soft flash punch on speed-camera traps / collisions
 */
export const CinematicFXShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSpeedNorm: { value: 0.0 },
    uNitro: { value: 0.0 },
    uWhiteFlash: { value: 0.0 },
    uTint: { value: [1.0, 1.0, 1.0] },
    uSaturation: { value: 1.12 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uSpeedNorm;
    uniform float uNitro;
    uniform float uWhiteFlash;
    uniform vec3 uTint;
    uniform float uSaturation;
    varying vec2 vUv;

    void main() {
      vec2 center = vUv - 0.5;
      float dist = length(center);

      // Subtle photographic chromatic aberration at extreme speed & nitro
      float ca = (uNitro * 0.0028 + max(0.0, uSpeedNorm - 0.62) * 0.0014) * dist * 2.0;
      vec2 dir = dist > 0.0001 ? center / dist : vec2(0.0);

      float r = texture2D(tDiffuse, vUv + dir * ca).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - dir * ca).b;
      vec3 col = vec3(r, g, b);

      // Dramatic multi-tap radial speed motion blur (sharp center, streaking asphalt & guardrails!)
      if (uSpeedNorm > 0.24 || uNitro > 0.05) {
        float edgeMask = smoothstep(0.18, 0.78, dist + max(0.0, 0.36 - vUv.y) * 0.45);
        float strength = (max(0.0, uSpeedNorm - 0.24) * 0.036 + uNitro * 0.022) * edgeMask;
        vec3 acc = col * 0.36;
        acc += texture2D(tDiffuse, vUv - center * strength * 0.35).rgb * 0.22;
        acc += texture2D(tDiffuse, vUv - center * strength * 0.72).rgb * 0.17;
        acc += texture2D(tDiffuse, vUv - center * strength * 1.12).rgb * 0.14;
        acc += texture2D(tDiffuse, vUv - center * strength * 1.55).rgb * 0.11;
        col = acc;
      }

      // Filmic saturation & subtle contrast curve
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, uSaturation);
      col = col * uTint;
      col = clamp(col * 1.02 - 0.008, 0.0, 1.0);

      // Gentle dynamic speed vignette
      float vigStrength = 0.15 + uSpeedNorm * 0.14 + uNitro * 0.08;
      float vig = 1.0 - smoothstep(0.46, 0.98, dist) * vigStrength;
      col *= vig;

      // Speed camera strobe / flash punch
      col = mix(col, vec3(1.0, 0.98, 0.94), clamp(uWhiteFlash, 0.0, 0.85));

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};
