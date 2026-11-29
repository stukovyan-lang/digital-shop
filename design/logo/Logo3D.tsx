import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface Logo3DProps {
  className?: string;
  autoRotate?: boolean;
}

export function Logo3D({ className, autoRotate = true }: Logo3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0.45, 0.15, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.autoRotate = autoRotate;
    controls.autoRotateSpeed = 1.8;

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.78));
    const key = new THREE.DirectionalLight(0xffffff, 2.1);
    key.position.set(-3.5, 4.5, 5);
    scene.add(key);

    const rimBlue = new THREE.DirectionalLight(0x60a5fa, 1.5);
    rimBlue.position.set(-4, -1.5, -4);
    scene.add(rimBlue);

    const rimViolet = new THREE.DirectionalLight(0xc026d3, 1.35);
    rimViolet.position.set(4.5, -1, -3);
    scene.add(rimViolet);

    type Pt = [number, number];
    const cubicBezier = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
      const u = 1 - t;
      return [
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
      ];
    };

    const to3D = (x: number, y: number, z = 0) =>
      new THREE.Vector3((x - 100) * 0.02, (100 - y) * 0.02, z);

    const createGradientTexture = (stops: { t: number; hex: string }[]) => {
      const size = 1024;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d')!;

      const grad = ctx.createLinearGradient(0, 0, 0, size);
      for (const s of stops) grad.addColorStop(s.t, s.hex);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      const imgData = ctx.getImageData(0, 0, size, size);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 2.2;
        data[i] = Math.min(255, Math.max(0, data[i] + noise));
        data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
        data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
      }
      ctx.putImageData(imgData, 0, 0);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
      return tex;
    };

    const leftTexture = createGradientTexture([
      { t: 0.0, hex: '#F0F6FF' },
      { t: 0.18, hex: '#3B82F6' },
      { t: 0.58, hex: '#1D4ED8' },
      { t: 1.0, hex: '#1E3A8A' },
    ]);

    const rightTexture = createGradientTexture([
      { t: 0.0, hex: '#2563EB' },
      { t: 0.35, hex: '#4C1D95' },
      { t: 0.72, hex: '#86198F' },
      { t: 1.0, hex: '#BE185D' },
    ]);

    const buildSmoothWing = (isRight: boolean) => {
      const SEG_LEN = 84;
      const SEG_PROF = 12;

      const outerPts: [Pt, Pt, Pt, Pt] = isRight
        ? [[100, 22], [126, 66], [152, 120], [168, 178]]
        : [[100, 22], [74, 66], [48, 120], [32, 178]];

      const innerUpper: [Pt, Pt, Pt, Pt] = isRight
        ? [[100, 22], [99, 44], [98, 68], [98, 94]]
        : [[100, 22], [101, 44], [101, 68], [100, 95]];

      const innerLower: [Pt, Pt, Pt, Pt] = isRight
        ? [[98, 94], [122, 110], [144, 138], [168, 178]]
        : [[100, 95], [78, 110], [56, 138], [32, 178]];

      const zOff = isRight ? -0.02 : 0.02;
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];
      const cols = SEG_PROF + 1;

      for (let side = 0; side < 2; side++) {
        const sign = side === 0 ? 1 : -1;
        for (let i = 0; i <= SEG_LEN; i++) {
          const t = i / SEG_LEN;
          const pOut = cubicBezier(...outerPts, t);
          const pIn =
            t < 0.42
              ? cubicBezier(...innerUpper, t / 0.42)
              : cubicBezier(...innerLower, (t - 0.42) / 0.58);

          const maxD = 0.27 * Math.sin(Math.PI * Math.pow(t, 0.72));
          const edgeB = 0.014 * Math.sin(Math.PI * t);

          for (let j = 0; j <= SEG_PROF; j++) {
            const u = j / SEG_PROF;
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

      const backOffset = (SEG_LEN + 1) * cols;
      for (let i = 0; i < SEG_LEN; i++) {
        for (let j = 0; j < SEG_PROF; j++) {
          const a = i * cols + j;
          const b = (i + 1) * cols + j;
          const c = (i + 1) * cols + (j + 1);
          const d = i * cols + (j + 1);

          const ba = backOffset + a;
          const bb = backOffset + b;
          const bc = backOffset + c;
          const bd = backOffset + d;

          if (!isRight) {
            indices.push(a, b, c, a, c, d);
            indices.push(ba, bc, bb, ba, bd, bc);
          } else {
            indices.push(a, c, b, a, d, c);
            indices.push(ba, bb, bc, ba, bc, bd);
          }
        }

        const f0 = i * cols;
        const f0Next = (i + 1) * cols;
        const b0 = backOffset + f0;
        const b0Next = backOffset + f0Next;

        const f1 = i * cols + SEG_PROF;
        const f1Next = (i + 1) * cols + SEG_PROF;
        const b1 = backOffset + f1;
        const b1Next = backOffset + f1Next;

        if (!isRight) {
          indices.push(f0, b0, b0Next, f0, b0Next, f0Next);
          indices.push(f1, f1Next, b1Next, f1, b1Next, b1);
        } else {
          indices.push(f0, b0Next, b0, f0, f0Next, b0Next);
          indices.push(f1, b1Next, f1Next, f1, b1, b1Next);
        }
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    const leftMat = new THREE.MeshPhysicalMaterial({
      map: leftTexture,
      roughness: 0.22,
      metalness: 0.14,
      clearcoat: 0.45,
      clearcoatRoughness: 0.18,
    });

    const rightMat = new THREE.MeshPhysicalMaterial({
      map: rightTexture,
      roughness: 0.24,
      metalness: 0.16,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
    });

    const leftGeo = buildSmoothWing(false);
    const rightGeo = buildSmoothWing(true);
    scene.add(new THREE.Mesh(leftGeo, leftMat), new THREE.Mesh(rightGeo, rightMat));

    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      leftGeo.dispose();
      rightGeo.dispose();
      leftTexture.dispose();
      rightTexture.dispose();
      leftMat.dispose();
      rightMat.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [autoRotate]);

  return <div ref={mountRef} className={className} style={{ width: '100%', height: '100%' }} />;
}
