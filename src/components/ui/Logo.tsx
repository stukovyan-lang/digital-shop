import { useId } from 'react';
import { site } from '@/config/site';

/** viewBox знака: 136×156 */
const RATIO = 136 / 156;

/**
 * Плоский знак AIveyan (исходник — design/logo/Logo.tsx).
 * Рядом с текстом «AIveyan» передавайте `decorative` (SVG станет aria-hidden),
 * иначе знак получает aria-label. Крылья помечены data-wing — за них цепляется анимация прелоадера.
 */
export function Logo({
  size = 40,
  decorative = false,
  className,
}: {
  /** высота в px */
  size?: number;
  decorative?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const leftId = `logo-left-${uid}`;
  const rightId = `logo-right-${uid}`;
  const foldId = `logo-fold-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="32 22 136 156"
      width={size * RATIO}
      height={size}
      fill="none"
      className={className}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': site.name })}
    >
      <defs>
        <linearGradient id={leftId} x1="95" y1="22" x2="30" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F0F6FF" />
          <stop offset="18%" stopColor="#3B82F6" />
          <stop offset="58%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient
          id={rightId}
          x1="100"
          y1="22"
          x2="170"
          y2="178"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="35%" stopColor="#4C1D95" />
          <stop offset="72%" stopColor="#86198F" />
          <stop offset="100%" stopColor="#BE185D" />
        </linearGradient>
        <linearGradient
          id={foldId}
          x1="100"
          y1="30"
          x2="112"
          y2="110"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#090D16" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#3B0764" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        data-wing="right"
        d="M100 22 C126 66 152 120 168 178 C144 138 122 110 98 94 C98 68 99 44 100 22 Z"
        fill={`url(#${rightId})`}
      />
      <path
        data-wing="fold"
        d="M100 22 C108 48 112 76 108 102 C104 99 101 96 98 94 C98 68 99 44 100 22 Z"
        fill={`url(#${foldId})`}
      />
      <path
        data-wing="left"
        d="M100 22 C74 66 48 120 32 178 C56 138 78 110 100 95 C101 68 101 44 100 22 Z"
        fill={`url(#${leftId})`}
      />
    </svg>
  );
}
