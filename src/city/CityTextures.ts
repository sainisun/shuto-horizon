import * as THREE from 'three';

function mkCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function hash(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/**
 * Rich procedural textures tailored for Tokyo City (neon glass, vertical signs, scramble crossings)
 * and Jaipur City (authentic Pink City terracotta sandstone, arched bazaar colonnades, Hawa Mahal jharokhas).
 */
export class CityTextures {
  public readonly tokyoAsphalt: THREE.CanvasTexture;
  public readonly jaipurAsphalt: THREE.CanvasTexture;
  public readonly sidewalkTokyo: THREE.CanvasTexture;
  public readonly sidewalkJaipur: THREE.CanvasTexture;
  public readonly jaipurPinkWall: THREE.CanvasTexture;
  public readonly jaipurBazaarFront: THREE.CanvasTexture;
  public readonly hawaMahalFacade: THREE.CanvasTexture;
  public readonly tokyoNeonSigns: THREE.CanvasTexture[];
  public readonly tokyoShopfront: THREE.CanvasTexture;
  public readonly crossingTex: THREE.CanvasTexture;
  public readonly scrambleTex: THREE.CanvasTexture;
  public readonly shopAwningColors = ['#e11d48', '#f59e0b', '#0284c7', '#16a34a', '#ea580c', '#9333ea'];

  constructor() {
    this.tokyoAsphalt = this.makeAsphalt('#1c2028', '#e5e7eb');
    this.jaipurAsphalt = this.makeAsphalt('#322e2d', '#f5e6cf');
    this.sidewalkTokyo = this.makeSidewalk('#3d434f', '#2d323c');
    this.sidewalkJaipur = this.makeSidewalk('#c99a83', '#b07b64');
    this.jaipurPinkWall = this.makeJaipurPinkWall();
    this.jaipurBazaarFront = this.makeJaipurBazaarFront();
    this.hawaMahalFacade = this.makeHawaMahalFacade();
    this.tokyoShopfront = this.makeTokyoShopfront();
    this.tokyoNeonSigns = this.makeTokyoNeonSigns();
    this.crossingTex = this.makeCrosswalkTexture(false);
    this.scrambleTex = this.makeCrosswalkTexture(true);
  }

  private makeAsphalt(base: string, lineColor: string): THREE.CanvasTexture {
    const [c, ctx] = mkCanvas(512, 512);
    const drawMarkings = () => {
      ctx.fillStyle = lineColor;
      ctx.fillRect(14, 0, 10, 512);
      ctx.fillRect(488, 0, 10, 512);
      for (let y = 0; y < 512; y += 128) {
        ctx.fillStyle = '#facc15';
        ctx.fillRect(248, y + 16, 16, 72);
      }
    };

    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 6500; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const b = Math.floor(20 + Math.random() * 28);
      ctx.fillStyle = `rgba(${b + 10},${b + 10},${b + 14},0.28)`;
      ctx.fillRect(x, y, 2, 2);
    }
    drawMarkings();

    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;

    // Upgrade in-place with real CC0 photographed asphalt texture when ready
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      ctx.drawImage(img, 0, 0, 512, 512);
      ctx.fillStyle = base === '#1c2028' ? 'rgba(12,16,24,0.52)' : 'rgba(54,42,36,0.34)';
      ctx.fillRect(0, 0, 512, 512);
      drawMarkings();
      t.needsUpdate = true;
    };
    img.src = './textures/asphalt/color.webp';

    return t;
  }

  private makeSidewalk(a: string, b: string): THREE.CanvasTexture {
    const [c, ctx] = mkCanvas(128, 128);
    ctx.fillStyle = a;
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = b;
    ctx.lineWidth = 2;
    for (let i = 0; i <= 128; i += 32) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 128); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(128, i); ctx.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(6, 6);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  private makeJaipurPinkWall(): THREE.CanvasTexture {
    const [c, ctx] = mkCanvas(256, 256);
    ctx.fillStyle = '#cf7466';
    ctx.fillRect(0, 0, 256, 256);
    // Subtle sandstone block texture
    for (let y = 0; y < 256; y += 24) {
      const shade = (hash(1, y) - 0.5) * 18;
      ctx.fillStyle = `rgb(${207 + shade},${116 + shade * 0.7},${102 + shade * 0.6})`;
      ctx.fillRect(0, y, 256, 23);
      ctx.fillStyle = 'rgba(110, 42, 34, 0.25)';
      ctx.fillRect(0, y + 23, 256, 1);
    }
    // White Rajputana ornamental trim bands
    ctx.fillStyle = '#f6e7d4';
    ctx.fillRect(0, 4, 256, 5);
    ctx.fillRect(0, 126, 256, 4);
    ctx.fillRect(0, 246, 256, 5);

    // Arched windows with cream border outlines
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const cx = col * 64 + 32;
        const by = row * 124 + 98;
        ctx.fillStyle = '#f6e7d4';
        ctx.beginPath();
        ctx.arc(cx, by - 30, 16, Math.PI, 0);
        ctx.lineTo(cx + 16, by);
        ctx.lineTo(cx - 16, by);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#3b2421';
        ctx.beginPath();
        ctx.arc(cx, by - 28, 12, Math.PI, 0);
        ctx.lineTo(cx + 12, by - 3);
        ctx.lineTo(cx - 12, by - 3);
        ctx.closePath();
        ctx.fill();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  private makeJaipurBazaarFront(): THREE.CanvasTexture {
    const [c, ctx] = mkCanvas(256, 128);
    ctx.fillStyle = '#d47c6d';
    ctx.fillRect(0, 0, 256, 128);
    ctx.fillStyle = '#f8ead5';
    ctx.fillRect(0, 0, 256, 6);
    ctx.fillRect(0, 62, 256, 4);
    // 3 arched shop entrances + warm interior shop light!
    for (let i = 0; i < 3; i++) {
      const cx = i * 85 + 42;
      ctx.fillStyle = '#f8ead5';
      ctx.beginPath();
      ctx.arc(cx, 88, 28, Math.PI, 0);
      ctx.lineTo(cx + 28, 128);
      ctx.lineTo(cx - 28, 128);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = i % 2 === 0 ? '#ffd28a' : '#ffbf69';
      ctx.beginPath();
      ctx.arc(cx, 90, 23, Math.PI, 0);
      ctx.lineTo(cx + 23, 128);
      ctx.lineTo(cx - 23, 128);
      ctx.closePath();
      ctx.fill();
      // Upper jharokha arches
      ctx.fillStyle = '#f8ead5';
      ctx.fillRect(cx - 16, 20, 32, 28);
      ctx.fillStyle = '#472a25';
      ctx.fillRect(cx - 11, 24, 22, 20);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  private makeHawaMahalFacade(): THREE.CanvasTexture {
    const [c, ctx] = mkCanvas(512, 256);
    ctx.fillStyle = '#cb6d5f';
    ctx.fillRect(0, 0, 512, 256);
    ctx.fillStyle = '#f7e6cf';
    for (let r = 0; r < 5; r++) {
      const y = r * 50 + 6;
      ctx.fillRect(0, y, 512, 4);
      const cols = 12;
      for (let i = 0; i < cols; i++) {
        const cx = i * (512 / cols) + 21;
        // Scalloped honeycomb jharokha pod!
        ctx.fillStyle = '#e08979';
        ctx.beginPath();
        ctx.arc(cx, y + 20, 14, Math.PI, 0);
        ctx.lineTo(cx + 14, y + 44);
        ctx.lineTo(cx - 14, y + 44);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#f7e6cf';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = r < 4 ? '#3c1f1c' : '#ffd285';
        ctx.beginPath();
        ctx.arc(cx, y + 22, 8, Math.PI, 0);
        ctx.lineTo(cx + 8, y + 40);
        ctx.lineTo(cx - 8, y + 40);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#f7e6cf';
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  private makeTokyoShopfront(): THREE.CanvasTexture {
    const [c, ctx] = mkCanvas(256, 256);
    ctx.fillStyle = '#181e2c';
    ctx.fillRect(0, 0, 256, 256);
    // Bright street-level retail windows
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(10, 178, 108, 66);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(138, 178, 108, 66);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(14, 184, 100, 14);
    ctx.fillRect(142, 184, 100, 14);
    // Upper glowing office & apartment grid
    for (let ry = 0; ry < 4; ry++) {
      for (let cx = 0; cx < 6; cx++) {
        const lit = hash(cx, ry) > 0.32;
        ctx.fillStyle = lit ? (hash(ry, cx) > 0.5 ? '#fde68a' : '#bae6fd') : '#0f172a';
        ctx.fillRect(cx * 40 + 12, ry * 36 + 16, 26, 22);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  private makeTokyoNeonSigns(): THREE.CanvasTexture[] {
    const labels = [
      { bg: '#e11d48', fg: '#ffffff', txt: '渋谷 SHIBUYA' },
      { bg: '#0284c7', fg: '#e0f2fe', txt: '秋葉原 AKIBA' },
      { bg: '#f59e0b', fg: '#111827', txt: 'ラーメン RAMEN' },
      { bg: '#16a34a', fg: '#dcfce7', txt: '24H MARKET' },
      { bg: '#7c3aed', fg: '#f3e8ff', txt: 'ARCADE 東京' },
    ];
    return labels.map((l) => {
      const [c, ctx] = mkCanvas(128, 256);
      ctx.fillStyle = l.bg;
      ctx.fillRect(0, 0, 128, 256);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 6;
      ctx.strokeRect(6, 6, 116, 244);
      ctx.fillStyle = l.fg;
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.save();
      ctx.translate(64, 128);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(l.txt, 0, 0);
      ctx.restore();
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return t;
    });
  }

  private makeCrosswalkTexture(scramble: boolean): THREE.CanvasTexture {
    const [c, ctx] = mkCanvas(256, 256);
    ctx.fillStyle = '#20242c';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#f1f5f9';
    // 4-side zebra stripes
    for (let i = 44; i <= 204; i += 22) {
      ctx.fillRect(i, 6, 12, 30);
      ctx.fillRect(i, 220, 12, 30);
      ctx.fillRect(6, i, 30, 12);
      ctx.fillRect(220, i, 30, 12);
    }
    if (scramble) {
      ctx.save();
      ctx.translate(128, 128);
      ctx.rotate(Math.PI / 4);
      for (let i = -80; i <= 80; i += 22) ctx.fillRect(i, -96, 11, 192);
      ctx.restore();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  public dispose(): void {
    [
      this.tokyoAsphalt, this.jaipurAsphalt, this.sidewalkTokyo, this.sidewalkJaipur,
      this.jaipurPinkWall, this.jaipurBazaarFront, this.hawaMahalFacade, this.tokyoShopfront,
      this.crossingTex, this.scrambleTex, ...this.tokyoNeonSigns,
    ].forEach((t) => t.dispose());
  }
}
