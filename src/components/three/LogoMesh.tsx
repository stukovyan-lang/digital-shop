'use client';

import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
  AdditiveBlending,
  BackSide,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  type BufferGeometry,
  type Group,
  type Material,
} from 'three';
import type { SceneQuality } from './GlassCard';
import { buildSmoothWing, getLogoTextures } from './logoGeometry';

/**
 * Центральный объект hero: знак AIveyan в 3D (крылья из design/logo/Logo3D.tsx).
 * Рисуется в общей сцене — без своего WebGLRenderer/OrbitControls. Медленно вращается;
 * наклон за курсором/гироскопом даёт родительская группа сцены.
 *  high   — clearcoat + аддитивный ободок для Bloom-свечения по краям;
 *  medium — упрощённый MeshStandardMaterial, меньше сегментов.
 */
export function LogoMesh({
  quality,
  scale,
  position,
}: {
  quality: SceneQuality;
  scale: number;
  position: [number, number, number];
}) {
  const spin = useRef<Group>(null);
  const high = quality === 'high';

  const parts = useMemo(() => {
    const seg: [number, number] = high ? [84, 12] : [48, 8];
    const tex = getLogoTextures();
    const geos: BufferGeometry[] = [buildSmoothWing(false, ...seg), buildSmoothWing(true, ...seg)];
    const mats: Material[] = high
      ? [
          new MeshPhysicalMaterial({
            map: tex.left,
            roughness: 0.22,
            metalness: 0.14,
            clearcoat: 0.45,
            clearcoatRoughness: 0.18,
          }),
          new MeshPhysicalMaterial({
            map: tex.right,
            roughness: 0.24,
            metalness: 0.16,
            clearcoat: 0.45,
            clearcoatRoughness: 0.2,
          }),
        ]
      : [
          new MeshStandardMaterial({ map: tex.left, roughness: 0.35, metalness: 0.12 }),
          new MeshStandardMaterial({ map: tex.right, roughness: 0.35, metalness: 0.12 }),
        ];
    // ободок: чуть увеличенная копия, видна только по краям (BackSide) — его подхватывает Bloom
    const rim: Material[] = high
      ? [
          new MeshBasicMaterial({
            color: '#5b9bff',
            side: BackSide,
            transparent: true,
            opacity: 0.55,
            blending: AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          }),
          new MeshBasicMaterial({
            color: '#e0359a',
            side: BackSide,
            transparent: true,
            opacity: 0.55,
            blending: AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          }),
        ]
      : [];
    return { geos, mats, rim };
  }, [high]);

  // геометрию и материалы освобождаем при размонтировании (текстуры — общие, живут дольше)
  useEffect(
    () => () => {
      parts.geos.forEach((g) => g.dispose());
      parts.mats.forEach((m) => m.dispose());
      parts.rim.forEach((m) => m.dispose());
    },
    [parts],
  );

  useFrame((_, dt) => {
    if (spin.current) spin.current.rotation.y += dt * 0.32;
  });

  return (
    <group position={position} scale={scale}>
      <group ref={spin}>
        <mesh geometry={parts.geos[0]} material={parts.mats[0]} />
        <mesh geometry={parts.geos[1]} material={parts.mats[1]} />
        {high && (
          <>
            <mesh geometry={parts.geos[0]} material={parts.rim[0]} scale={1.035} />
            <mesh geometry={parts.geos[1]} material={parts.rim[1]} scale={1.035} />
          </>
        )}
      </group>
    </group>
  );
}
