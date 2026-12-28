import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import type { WeatherConfig } from '../types';

interface CachedHDRI {
  envRT: THREE.WebGLRenderTarget;
  bgTex: THREE.DataTexture;
}

const HDRI_TUNING: Record<string, { bg: number; env: number; rotY: number }> = {
  day: { bg: 0.92, env: 1.05, rotY: 0.6 },
  hot_sunny: { bg: 0.86, env: 1.08, rotY: 1.2 },
  snow: { bg: 0.88, env: 1.02, rotY: 0.4 },
  sunset: { bg: 0.94, env: 1.38, rotY: 2.35 },
  night: { bg: 0.78, env: 1.55, rotY: 1.65 },
  night_rain: { bg: 0.56, env: 1.65, rotY: 0.8 },
};

export class EnvironmentLoader {
  private pmrem: THREE.PMREMGenerator;
  private rgbeLoader = new RGBELoader();
  private currentEnvRT: THREE.WebGLRenderTarget | null = null;
  private hdriCache = new Map<string, CachedHDRI>();
  private hdriPending = new Map<string, Promise<CachedHDRI | null>>();
  private activeWeatherId: string | null = null;
  private skyMesh: THREE.Mesh;
  private skyMaterial: THREE.ShaderMaterial;

  constructor(renderer: THREE.WebGLRenderer) {
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();

    this.skyMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        uTopColor: { value: new THREE.Color('#040812') },
        uHorizonColor: { value: new THREE.Color('#132138') },
        uSunDir: { value: new THREE.Vector3(0.4, 0.3, -0.8).normalize() },
        uSunColor: { value: new THREE.Color('#ffb36b') },
        uIsNight: { value: 1.0 },
        uCloudCover: { value: 0.45 },
        uTime: { value: 0.0 },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform float uIsNight;
        uniform float uCloudCover;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * noise(p);
            p = rot * p * 2.05;
            a *= 0.5;
          }
          return v;
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.55));

          // Sun / Moon disc + natural photographic Rayleigh halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float glow = pow(sunDot, mix(14.0, 48.0, uIsNight)) * mix(0.46, 0.22, uIsNight);
          float wideGlow = pow(sunDot, 3.5) * mix(0.16, 0.04, uIsNight);
          float disc = smoothstep(0.9974, 0.9994, sunDot) * mix(1.25, 0.72, uIsNight);
          col += uSunColor * (glow + wideGlow + disc);

          // Moving layered volumetric-feel FBM clouds
          if (dir.y > 0.025 && uCloudCover > 0.01) {
            vec2 cuv = (dir.xz / (dir.y + 0.18)) * 1.45 + vec2(uTime * 0.012, uTime * 0.005);
            float n = fbm(cuv);
            float n2 = fbm(cuv * 2.1 - vec2(uTime * 0.008, 0.0));
            float cloud = smoothstep(0.46 - uCloudCover * 0.18, 0.82, n * 0.72 + n2 * 0.28);
            float horizonFade = smoothstep(0.025, 0.24, dir.y);
            vec3 cloudLight = mix(vec3(0.94, 0.95, 0.98), uSunColor, 0.28 + pow(sunDot, 4.0) * 0.42);
            vec3 cloudDark = mix(vec3(0.36, 0.42, 0.54), uTopColor * 0.65, 0.58);
            if (uIsNight > 0.5) {
              cloudLight = vec3(0.18, 0.23, 0.34) + uSunColor * pow(sunDot, 6.0) * 0.25;
              cloudDark = vec3(0.05, 0.08, 0.14);
            }
            vec3 cloudCol = mix(cloudDark, cloudLight, smoothstep(0.25, 0.85, n2 + pow(sunDot, 3.0) * 0.32));
            col = mix(col, cloudCol, cloud * horizonFade * mix(0.78, 0.48, uIsNight));
          }

          // Distant mountain / coastal skyline silhouette so the horizon has real depth
          float az = atan(dir.z, dir.x);
          float ridge = 0.012 + 0.028 * abs(sin(az * 3.0 + 0.7)) * abs(cos(az * 7.0 - 0.4))
                      + 0.016 * smoothstep(0.45, 0.95, sin(az * 17.0) * cos(az * 11.0));
          float ridgeMask = 1.0 - smoothstep(ridge - 0.004, ridge + 0.014, dir.y);
          vec3 ridgeCol = mix(uHorizonColor * 0.52 + uTopColor * 0.24, vec3(0.04, 0.06, 0.11), uIsNight);
          col = mix(col, ridgeCol, ridgeMask * smoothstep(-0.08, 0.005, dir.y) * 0.78);

          // Subtle atmospheric horizon mist softening the bridge-to-sky transition
          float mist = exp(-abs(dir.y) * 14.0);
          col = mix(col, mix(uHorizonColor * 0.88, vec3(0.18, 0.12, 0.12), uIsNight * 0.75), mist * 0.32);

          // Twinkling stars at night
          if (uIsNight > 0.5 && dir.y > 0.08) {
            vec2 starUv = floor(dir.xz / (dir.y + 0.15) * 190.0);
            float s = hash(starUv);
            if (s > 0.9942) {
              float tw = 0.75 + 0.25 * sin(uTime * 3.0 + s * 400.0);
              col += vec3(0.75, 0.86, 1.0) * smoothstep(0.08, 0.5, dir.y) * (s - 0.9942) * 190.0 * tw * uIsNight;
            }
          }

          // Warm horizon city bounce glow at night
          if (uIsNight > 0.5) {
            float band = exp(-abs(dir.y) * 9.5);
            col += vec3(0.20, 0.11, 0.08) * band * uIsNight;
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });

    this.skyMesh = new THREE.Mesh(new THREE.SphereGeometry(950, 32, 20), this.skyMaterial);
    this.skyMesh.frustumCulled = false;
  }

  public getSkyMesh(): THREE.Mesh {
    return this.skyMesh;
  }

  public updateTime(timeSec: number): void {
    this.skyMaterial.uniforms.uTime.value = timeSec;
  }

  private applyCachedHDRI(scene: THREE.Scene, weatherId: string, entry: CachedHDRI): void {
    const tune = HDRI_TUNING[weatherId] ?? { bg: 0.9, env: 1.15, rotY: 0 };
    scene.environment = entry.envRT.texture;
    scene.environmentIntensity = tune.env;
    scene.background = entry.bgTex;
    scene.backgroundIntensity = tune.bg;
    scene.backgroundRotation.set(0, tune.rotY, 0);
    scene.environmentRotation.set(0, tune.rotY, 0);
    this.skyMesh.visible = false;
  }

  private fetchHDRI(weatherId: string): Promise<CachedHDRI | null> {
    const hit = this.hdriCache.get(weatherId);
    if (hit) return Promise.resolve(hit);
    const inflight = this.hdriPending.get(weatherId);
    if (inflight) return inflight;

    const url = `./hdri/${weatherId}.hdr`;
    const promise = this.rgbeLoader
      .loadAsync(url)
      .then((tex) => {
        tex.mapping = THREE.EquirectangularReflectionMapping;
        tex.needsUpdate = true;
        const envRT = this.pmrem.fromEquirectangular(tex);
        const entry: CachedHDRI = { envRT, bgTex: tex };
        this.hdriCache.set(weatherId, entry);
        this.hdriPending.delete(weatherId);
        return entry;
      })
      .catch(() => {
        this.hdriPending.delete(weatherId);
        return null;
      });

    this.hdriPending.set(weatherId, promise);
    return promise;
  }

  public applyWeather(
    scene: THREE.Scene,
    weather: WeatherConfig,
    envMapSize = 256,
    onReady?: () => void
  ): void {
    this.activeWeatherId = weather.id;

    // Instant cached real HDRI hit — zero procedural delay!
    const cached = this.hdriCache.get(weather.id);
    if (cached) {
      this.applyCachedHDRI(scene, weather.id, cached);
      onReady?.();
      return;
    }

    // Immediate procedural sky + PMREM fallback while the 1K HDRI loads
    this.skyMesh.visible = true;
    scene.backgroundIntensity = 1.0;
    scene.environmentIntensity = 1.0;

    const elev = THREE.MathUtils.degToRad(weather.sunElevation);
    const azim = THREE.MathUtils.degToRad(weather.sunAzimuth);
    const sunDir = new THREE.Vector3(
      Math.cos(elev) * Math.sin(azim),
      Math.sin(elev),
      -Math.cos(elev) * Math.cos(azim)
    ).normalize();

    this.skyMaterial.uniforms.uTopColor.value.set(weather.skyTop);
    this.skyMaterial.uniforms.uHorizonColor.value.set(weather.skyHorizon);
    this.skyMaterial.uniforms.uSunDir.value.copy(sunDir);
    this.skyMaterial.uniforms.uSunColor.value.set(weather.sunColor);
    this.skyMaterial.uniforms.uIsNight.value = weather.isNight ? 1.0 : 0.0;
    this.skyMaterial.uniforms.uCloudCover.value = weather.isSnow ? 0.85 : weather.isWet ? 0.72 : weather.isHot ? 0.25 : 0.52;

    const envScene = new THREE.Scene();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 14), this.skyMaterial);
    envScene.add(dome);

    const stripGeo = new THREE.PlaneGeometry(36, 1.8);
    const stripColor = weather.isNight ? new THREE.Color('#ffbe6e').multiplyScalar(3.2) : new THREE.Color('#ffffff').multiplyScalar(2.4);
    const stripMat = new THREE.MeshBasicMaterial({ color: stripColor, side: THREE.DoubleSide });
    for (let i = -2; i <= 2; i++) {
      const strip = new THREE.Mesh(stripGeo, stripMat);
      strip.position.set(i * 12, 16, -i * 6);
      strip.rotation.x = Math.PI / 2;
      envScene.add(strip);
    }
    if (weather.isNight) {
      const neonMatL = new THREE.MeshBasicMaterial({ color: new THREE.Color('#42b6ff').multiplyScalar(2.2), side: THREE.DoubleSide });
      const neonMatR = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff5540').multiplyScalar(2.0), side: THREE.DoubleSide });
      const stripL = new THREE.Mesh(new THREE.PlaneGeometry(50, 3), neonMatL);
      stripL.position.set(-28, 3, 0);
      stripL.lookAt(0, 2, 0);
      envScene.add(stripL);
      const stripR = new THREE.Mesh(new THREE.PlaneGeometry(50, 3), neonMatR);
      stripR.position.set(28, 3, 0);
      stripR.lookAt(0, 2, 0);
      envScene.add(stripR);
    }

    const groundMat = new THREE.MeshBasicMaterial({ color: weather.isNight ? '#1b2029' : weather.isSnow ? '#cad8e6' : '#65696e' });
    const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 24), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -4;
    envScene.add(ground);

    const prevRT = this.currentEnvRT;
    const rt = this.pmrem.fromScene(envScene, 0.025, 0.1, 100);
    void envMapSize;
    this.currentEnvRT = rt;
    scene.environment = rt.texture;
    if (prevRT) prevRT.dispose();

    stripGeo.dispose();
    stripMat.dispose();
    ground.geometry.dispose();
    groundMat.dispose();

    // Load real CC0 Poly Haven 1K HDRI in background and swap cleanly when ready
    const targetId = weather.id;
    this.fetchHDRI(targetId).then((entry) => {
      if (!entry || this.activeWeatherId !== targetId) return;
      this.applyCachedHDRI(scene, targetId, entry);
      onReady?.();
    });
  }

  public async loadHDRI(url: string, scene: THREE.Scene): Promise<boolean> {
    try {
      const tex = await this.rgbeLoader.loadAsync(url);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      const envRT = this.pmrem.fromEquirectangular(tex);
      if (this.currentEnvRT) this.currentEnvRT.dispose();
      this.currentEnvRT = envRT;
      scene.environment = envRT.texture;
      scene.background = tex;
      this.skyMesh.visible = false;
      return true;
    } catch {
      return false;
    }
  }

  public dispose(): void {
    this.currentEnvRT?.dispose();
    this.hdriCache.forEach((entry) => {
      entry.envRT.dispose();
      entry.bgTex.dispose();
    });
    this.hdriCache.clear();
    this.hdriPending.clear();
    this.pmrem.dispose();
    this.skyMesh.geometry.dispose();
    this.skyMaterial.dispose();
  }
}
