import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import type { WeatherConfig } from '../types';

export class EnvironmentLoader {
  private pmrem: THREE.PMREMGenerator;
  private rgbeLoader = new RGBELoader();
  private currentEnvRT: THREE.WebGLRenderTarget | null = null;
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
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.52));

          // Sun / Moon disc and atmospheric scattering halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          float glow = pow(sunDot, mix(14.0, 48.0, uIsNight)) * mix(0.65, 0.25, uIsNight);
          float disc = smoothstep(0.9965, 0.9992, sunDot) * mix(1.8, 0.7, uIsNight);
          col += uSunColor * (glow + disc);

          // Subtle stars at night
          if (uIsNight > 0.5 && dir.y > 0.08) {
            vec2 starUv = floor(dir.xz / (dir.y + 0.15) * 180.0);
            float s = hash(starUv);
            if (s > 0.9945) {
              col += vec3(0.75, 0.85, 1.0) * smoothstep(0.08, 0.5, dir.y) * (s - 0.9945) * 180.0 * uIsNight;
            }
          }

          // Subtle horizon city bounce glow at night
          if (uIsNight > 0.5) {
            float band = exp(-abs(dir.y) * 9.0);
            col += vec3(0.18, 0.10, 0.07) * band * uIsNight;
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

  public applyWeather(scene: THREE.Scene, weather: WeatherConfig, envMapSize = 256): void {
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

    // Build real-time PMREM environment map from procedural sky + softbox street light strips
    const envScene = new THREE.Scene();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 24, 14), this.skyMaterial);
    envScene.add(dome);

    // Overhead highway light strips for sharp automotive clearcoat reflections
    const stripGeo = new THREE.PlaneGeometry(36, 1.8);
    const stripColor = weather.isNight ? new THREE.Color('#ffbe6e').multiplyScalar(3.2) : new THREE.Color('#ffffff').multiplyScalar(2.4);
    const stripMat = new THREE.MeshBasicMaterial({ color: stripColor, side: THREE.DoubleSide });
    for (let i = -2; i <= 2; i++) {
      const strip = new THREE.Mesh(stripGeo, stripMat);
      strip.position.set(i * 12, 16, -i * 6);
      strip.rotation.x = Math.PI / 2;
      envScene.add(strip);
    }
    // Horizon city accent light strip (gives supercars gorgeous cyan/amber side reflections at night)
    if (weather.isNight) {
      const neonMatL = new THREE.MeshBasicMaterial({ color: new THREE.Color('#42b6ff').multiplyScalar(2.0), side: THREE.DoubleSide });
      const neonMatR = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff5540').multiplyScalar(1.8), side: THREE.DoubleSide });
      const stripL = new THREE.Mesh(new THREE.PlaneGeometry(50, 3), neonMatL);
      stripL.position.set(-28, 3, 0);
      stripL.lookAt(0, 2, 0);
      envScene.add(stripL);
      const stripR = new THREE.Mesh(new THREE.PlaneGeometry(50, 3), neonMatR);
      stripR.position.set(28, 3, 0);
      stripR.lookAt(0, 2, 0);
      envScene.add(stripR);
    }

    // Ground bounce plane so underside reflections are never pure pitch black
    const groundMat = new THREE.MeshBasicMaterial({ color: weather.isNight ? '#1b2029' : '#65696e' });
    const ground = new THREE.Mesh(new THREE.CircleGeometry(60, 24), groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -4;
    envScene.add(ground);

    const prevRT = this.currentEnvRT;
    const rt = this.pmrem.fromScene(envScene, 0.025, 0.1, 100);
    // Size is determined internally by PMREM, envMapSize kept for future custom HDRI resolution options
    void envMapSize;
    this.currentEnvRT = rt;
    scene.environment = rt.texture;
    if (prevRT) prevRT.dispose();

    stripGeo.dispose();
    stripMat.dispose();
    ground.geometry.dispose();
    groundMat.dispose();
  }

  /**
   * Optional HDRI loader hook for user-supplied .hdr files in public/hdri/.
   */
  public async loadHDRI(url: string, scene: THREE.Scene): Promise<boolean> {
    try {
      const tex = await this.rgbeLoader.loadAsync(url);
      tex.mapping = THREE.EquirectangularReflectionMapping;
      const envRT = this.pmrem.fromEquirectangular(tex);
      if (this.currentEnvRT) this.currentEnvRT.dispose();
      this.currentEnvRT = envRT;
      scene.environment = envRT.texture;
      tex.dispose();
      return true;
    } catch {
      return false;
    }
  }

  public dispose(): void {
    this.currentEnvRT?.dispose();
    this.pmrem.dispose();
    this.skyMesh.geometry.dispose();
    this.skyMaterial.dispose();
  }
}
