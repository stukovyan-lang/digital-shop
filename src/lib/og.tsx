import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { site } from '@/config/site';

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = 'image/png';

// Путь от корня проекта; для деплоя файлы включены в трассировку (next.config.ts)
const load = async (name: string) => {
  const buf = await readFile(path.join(process.cwd(), 'src/assets/fonts', name));
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
};

/**
 * Единый рендер OG-картинки в стиле сайта. Шрифты — локальные woff (Unbounded 800,
 * Inter 500; кириллица + латиница), сеть при сборке не нужна.
 */
export async function renderOg({ title, subtitle }: { title: string; subtitle?: string }) {
  const [dCyr, dLat, iCyr, iLat] = await Promise.all([
    load('unbounded-cyrillic-800-normal.woff'),
    load('unbounded-latin-800-normal.woff'),
    load('inter-cyrillic-500-normal.woff'),
    load('inter-latin-500-normal.woff'),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: '#F4F2FF',
        background:
          'radial-gradient(700px 500px at 90% -10%, rgba(59,130,246,0.35), transparent 60%), radial-gradient(700px 500px at 0% 10%, rgba(255,46,136,0.32), transparent 60%), #07060D',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <svg width={56} height={64} viewBox="32 22 136 156" fill="none">
          <defs>
            <linearGradient id="l" x1="95" y1="22" x2="30" y2="178" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F0F6FF" />
              <stop offset="18%" stopColor="#3B82F6" />
              <stop offset="58%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </linearGradient>
            <linearGradient
              id="r"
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
              id="f"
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
            d="M100 22 C126 66 152 120 168 178 C144 138 122 110 98 94 C98 68 99 44 100 22 Z"
            fill="url(#r)"
          />
          <path
            d="M100 22 C108 48 112 76 108 102 C104 99 101 96 98 94 C98 68 99 44 100 22 Z"
            fill="url(#f)"
          />
          <path
            d="M100 22 C74 66 48 120 32 178 C56 138 78 110 100 95 C101 68 101 44 100 22 Z"
            fill="url(#l)"
          />
        </svg>
        <div
          style={{
            fontFamily: 'Unbounded, UnboundedLat',
            fontSize: 32,
            fontWeight: 800,
            display: 'flex',
          }}
        >
          <span
            style={{
              backgroundImage: 'linear-gradient(100deg, #4F8DF7, #9B6BF2 55%, #F0488B)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            AI
          </span>
          <span>{site.name.replace(/^AI/, '')}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            fontFamily: 'Unbounded, UnboundedLat',
            fontWeight: 800,
            fontSize: title.length > 28 ? 64 : 84,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontFamily: 'Inter, InterLat',
              fontSize: 34,
              color: '#A8A3C2',
              fontWeight: 500,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: 'Unbounded', data: dCyr, weight: 800, style: 'normal' },
        { name: 'UnboundedLat', data: dLat, weight: 800, style: 'normal' },
        { name: 'Inter', data: iCyr, weight: 500, style: 'normal' },
        { name: 'InterLat', data: iLat, weight: 500, style: 'normal' },
      ],
    },
  );
}
