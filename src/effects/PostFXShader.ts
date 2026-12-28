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

      // Subtle chromatic aberration at high speed & nitro boost
      float ca = (uNitro * 0.0055 + max(0.0, uSpeedNorm - 0.55) * 0.003) * dist * 2.0;
      vec2 dir = dist > 0.0001 ? center / dist : vec2(0.0);

      float r = texture2D(tDiffuse, vUv + dir * ca).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - dir * ca).b;
      vec3 col = vec3(r, g, b);

      // Subtle radial softness/motion feel near screen edges at extreme speed
      if (uSpeedNorm > 0.58) {
        float blurAmt = (uSpeedNorm - 0.58) * 0.012 * smoothstep(0.28, 0.72, dist);
        vec3 blurCol = texture2D(tDiffuse, vUv - center * blurAmt).rgb;
        col = mix(col, blurCol, 0.35);
      }

      // Filmic saturation & subtle contrast curve
      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(luma), col, uSaturation);
      col = col * uTint;
      col = clamp(col * 1.03 - 0.012, 0.0, 1.0);

      // Dynamic speed vignette
      float vigStrength = 0.24 + uSpeedNorm * 0.22 + uNitro * 0.12;
      float vig = 1.0 - smoothstep(0.42, 0.96, dist) * vigStrength;
      col *= vig;

      // Speed camera strobe / flash punch
      col = mix(col, vec3(1.0, 0.98, 0.94), clamp(uWhiteFlash, 0.0, 0.85));

      gl_FragColor = vec4(col, 1.0);
    }
  `,
};
