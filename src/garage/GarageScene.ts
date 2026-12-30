import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

/**
 * Interactive 3D Tokyo underground showroom turntable for inspecting & customizing all 4 supercars.
 */
export class GarageScene {
  public readonly scene = new THREE.Scene();
  public readonly carMount = new THREE.Group();
  public controls: OrbitControls | null = null;
  private turntableAngle = 0.55;
  private autoRotate = true;
  private lightRingMat: THREE.MeshBasicMaterial;
  private disposed = false;

  constructor(camera: THREE.PerspectiveCamera, domElement: HTMLElement) {
    this.scene.background = new THREE.Color('#090d14');
    this.scene.fog = new THREE.FogExp2('#090d14', 0.028);

    // Architectural studio lighting
    const hemi = new THREE.HemisphereLight('#c4daf7', '#1a1c22', 0.85);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight('#fff5e6', 2.4);
    keyLight.position.set(6, 10, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    const d = 6;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#4ba8ff', 1.5);
    rimLight.position.set(-7, 5, -7);
    this.scene.add(rimLight);

    const warmRim = new THREE.DirectionalLight('#ff9a4a', 1.0);
    warmRim.position.set(7, 3, -6);
    this.scene.add(warmRim);

    // Showroom studio floor
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#141922',
      roughness: 0.32,
      metalness: 0.55,
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(36, 48), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Rotating brushed concrete plinth turntable
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(3.45, 3.65, 0.22, 64),
      new THREE.MeshStandardMaterial({
        color: '#202630',
        roughness: 0.28,
        metalness: 0.65,
      })
    );
    plinth.position.y = 0.11;
    plinth.receiveShadow = true;
    this.scene.add(plinth);

    // Crisp recessed light ring around turntable edge
    this.lightRingMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(0.95, 1.2, 1.55),
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.52, 0.035, 12, 96), this.lightRingMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.22;
    this.scene.add(ring);

    // Overhead studio softbox light panels (gives supercar bodywork crisp linear reflections)
    const panelGeo = new THREE.PlaneGeometry(7.2, 0.75);
    const panelMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1.25, 1.32, 1.45),
      side: THREE.DoubleSide,
    });
    for (let i = -1; i <= 1; i++) {
      const panel = new THREE.Mesh(panelGeo, panelMat);
      panel.position.set(i * 2.4, 5.2, 0);
      panel.rotation.x = Math.PI / 2;
      this.scene.add(panel);
    }

    // Curved dark architectural showroom backdrop wall
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 16, 10, 48, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#10151f',
        roughness: 0.82,
        metalness: 0.18,
        side: THREE.BackSide,
      })
    );
    wall.position.y = 5;
    this.scene.add(wall);

    // Car mount rests cleanly atop turntable
    this.carMount.position.set(0, 0.22, 0);
    this.scene.add(this.carMount);

    // OrbitControls for interactive turntable inspection
    this.controls = new OrbitControls(camera, domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.enablePan = false;
    this.controls.minDistance = 5.4;
    this.controls.maxDistance = 12.8;
    this.controls.minPolarAngle = 0.20;
    this.controls.maxPolarAngle = Math.PI * 0.48;
    this.controls.target.set(0, 1.12, 0);
    this.controls.addEventListener('start', () => {
      this.autoRotate = false;
    });
  }

  public setBackdrop(mode: 'studio' | 'rooftop' | 'daylight'): void {
    if (mode === 'daylight') {
      this.scene.background = new THREE.Color('#8ec5f0');
      this.scene.fog = new THREE.FogExp2('#c2dcf2', 0.018);
      this.lightRingMat.color.set('#ffffff');
    } else if (mode === 'rooftop') {
      this.scene.background = new THREE.Color('#1c1f3b');
      this.scene.fog = new THREE.FogExp2('#4b2b3d', 0.022);
      this.lightRingMat.color.set('#ff8f40');
    } else {
      this.scene.background = new THREE.Color('#090d14');
      this.scene.fog = new THREE.FogExp2('#090d14', 0.028);
      this.lightRingMat.color.setRGB(1.4, 1.8, 2.2);
    }
  }

  public activate(camera: THREE.PerspectiveCamera, envTexture: THREE.Texture | null): void {
    this.scene.environment = envTexture;
    this.autoRotate = true;
    camera.fov = 44;
    camera.position.set(5.4, 2.25, 5.6);
    camera.updateProjectionMatrix();
    if (this.controls) {
      this.controls.enabled = true;
      this.controls.target.set(0, 0.9, 0);
      this.controls.update();
    }
  }

  public deactivate(): void {
    if (this.controls) {
      this.controls.enabled = false;
    }
  }

  public update(dt: number): void {
    if (this.disposed) return;
    if (this.autoRotate) {
      this.turntableAngle += dt * 0.22;
    }
    this.carMount.rotation.y = this.turntableAngle;
    this.controls?.update();
  }

  public dispose(): void {
    this.disposed = true;
    this.controls?.dispose();
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  }
}
