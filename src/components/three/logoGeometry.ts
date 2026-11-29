import {
  BufferGeometry,
  CanvasTexture,
  Float32BufferAttribute,
  SRGBColorSpace,
  Vector3,
} from 'three';

type Pt = [number, number];

/** Геометрия крыльев знака AIveyan (исходник — design/logo/Logo3D.tsx), без собственного рендерера. */

const cubicBezier = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

const to3D = (x: number, y: number, z = 0) => new Vector3((x - 100) * 0.02, (100 - y) * 0.02, z);

/** Высота знака в единицах сцены при scale = 1 (156 · 0.02) */
export const LOGO_HEIGHT = 3.12;

export function buildSmoothWing(isRight: boolean, segLen = 84, segProf = 12): BufferGeometry {
  const outerPts: [Pt, Pt, Pt, Pt] = isRight
    ? [
        [100, 22],
        [126, 66],
        [152, 120],
        [168, 178],
      ]
    : [
        [100, 22],
        [74, 66],
        [48, 120],
        [32, 178],
      ];
  const innerUpper: [Pt, Pt, Pt, Pt] = isRight
    ? [
        [100, 22],
        [99, 44],
        [98, 68],
        [98, 94],
      ]
    : [
        [100, 22],
        [101, 44],
        [101, 68],
        [100, 95],
      ];
  const innerLower: [Pt, Pt, Pt, Pt] = isRight
    ? [
        [98, 94],
        [122, 110],
        [144, 138],
        [168, 178],
      ]
    : [
        [100, 95],
        [78, 110],
        [56, 138],
        [32, 178],
      ];

  const zOff = isRight ? -0.02 : 0.02;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const cols = segProf + 1;

  for (let side = 0; side < 2; side++) {
    const sign = side === 0 ? 1 : -1;
    for (let i = 0; i <= segLen; i++) {
      const t = i / segLen;
      const pOut = cubicBezier(...outerPts, t);
      const pIn =
        t < 0.42
          ? cubicBezier(...innerUpper, t / 0.42)
          : cubicBezier(...innerLower, (t - 0.42) / 0.58);

      const maxD = 0.27 * Math.sin(Math.PI * Math.pow(t, 0.72));
      const edgeB = 0.014 * Math.sin(Math.PI * t);

      for (let j = 0; j <= segProf; j++) {
        const u = j / segProf;
        const px = pOut[0] + (pIn[0] - pOut[0]) * u;
        const py = pOut[1] + (pIn[1] - pOut[1]) * u;
        const dome = Math.pow(Math.sin(Math.PI * u), 0.85);
        const z = zOff + sign * (edgeB + (maxD - edgeB) * dome);
        const v = to3D(px, py, z);
        positions.push(v.x, v.y, v.z);
        uvs.push(u, 1 - t);
      }
    }
  }

  const backOffset = (segLen + 1) * cols;
  for (let i = 0; i < segLen; i++) {
    for (let j = 0; j < segProf; j++) {
      const a = i * cols + j;
      const b = (i + 1) * cols + j;
      const c = (i + 1) * cols + (j + 1);
      const d = i * cols + (j + 1);
      const ba = backOffset + a;
      const bb = backOffset + b;
      const bc = backOffset + c;
      const bd = backOffset + d;
      if (!isRight) {
        indices.push(a, b, c, a, c, d, ba, bc, bb, ba, bd, bc);
      } else {
        indices.push(a, c, b, a, d, c, ba, bb, bc, ba, bc, bd);
      }
    }
    const f0 = i * cols;
    const f0Next = (i + 1) * cols;
    const b0 = backOffset + f0;
    const b0Next = backOffset + f0Next;
    const f1 = i * cols + segProf;
    const f1Next = (i + 1) * cols + segProf;
    const b1 = backOffset + f1;
    const b1Next = backOffset + f1Next;
    if (!isRight) {
      indices.push(f0, b0, b0Next, f0, b0Next, f0Next, f1, f1Next, b1Next, f1, b1Next, b1);
    } else {
      indices.push(f0, b0Next, b0, f0, f0Next, b0Next, f1, b1Next, f1Next, f1, b1, b1Next);
    }
  }

  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

type Stop = { t: number; hex: string };
const LEFT: Stop[] = [
  { t: 0, hex: '#F0F6FF' },
  { t: 0.18, hex: '#3B82F6' },
  { t: 0.58, hex: '#1D4ED8' },
  { t: 1, hex: '#1E3A8A' },
];
const RIGHT: Stop[] = [
  { t: 0, hex: '#2563EB' },
  { t: 0.35, hex: '#4C1D95' },
  { t: 0.72, hex: '#86198F' },
  { t: 1, hex: '#BE185D' },
];

function gradientTexture(stops: Stop[]) {
  // градиент только по вертикали — достаточно узкой полосы; шум убирает бандинг
  const w = 64;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const s of stops) g.addColorStop(s.t, s.hex);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 2.2;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + n));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

let cache: { left: CanvasTexture; right: CanvasTexture } | null = null;

/** Текстуры генерируются один раз на страницу и переиспользуются при пересоздании сцены. */
export function getLogoTextures() {
  cache ??= { left: gradientTexture(LEFT), right: gradientTexture(RIGHT) };
  return cache;
}
