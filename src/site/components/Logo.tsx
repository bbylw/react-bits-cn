import { useId } from 'react'
import { cn } from '@/lib/utils'

/**
 * 站点徽标。
 * 构成：一条倾斜的椭圆轨道（呼应 React 的原子轨道）、沿轨道排布的 12 个圆角方块
 * （"bits"，大小与透明度递减形成旋转拖尾）、中心的 2×2 比特矩阵核心。
 *
 * 配色全部引用主题变量，改主题即改徽标：
 * 轨道与比特 = 浅琥珀 → 琥珀橙 → 赤陶；核心 = 赤金 → 琥珀橙。
 */
const BITS = [
  { x: 52.93, y: 19.61, s: 7, o: 0.95 },
  { x: 51.68, y: 26.11, s: 6.73, o: 0.9 },
  { x: 44.48, y: 33.5, s: 6, o: 0.85 },
  { x: 33.26, y: 39.84, s: 5, o: 0.72 },
  { x: 21.04, y: 43.4, s: 4, o: 0.6 },
  { x: 11.09, y: 43.24, s: 3.27, o: 0.5 },
  { x: 6.07, y: 39.39, s: 3, o: 0.45 },
  { x: 7.33, y: 32.9, s: 3.27, o: 0.5 },
  { x: 14.52, y: 25.5, s: 4, o: 0.6 },
  { x: 25.74, y: 19.16, s: 5, o: 0.72 },
  { x: 37.96, y: 15.6, s: 6, o: 0.85 },
  { x: 47.92, y: 15.77, s: 6.73, o: 0.9 },
]

type LogoProps = {
  /** 徽标边长（像素） */
  size?: number
  /** 是否在徽标右侧显示站点名 */
  withWordmark?: boolean
  /** 站点名后缀，默认「中文站」；传空字符串则只显示 React Bits */
  suffix?: string
  className?: string
}

export default function Logo({ size = 28, withWordmark = false, suffix = '中文站', className }: LogoProps) {
  // useId 保证同页面多个实例时渐变 id 不冲突
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
  const brand = `rbBrand${id}`
  const core = `rbCore${id}`

  return (
    <span className={cn('flex shrink-0 items-center gap-2.5', className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        role="img"
        aria-label="React Bits 中文站"
        className="shrink-0 overflow-visible"
      >
        <defs>
          <linearGradient id={brand} x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--color-brand-primary-soft)" />
            <stop offset="0.45" stopColor="var(--color-brand-primary)" />
            <stop offset="1" stopColor="var(--color-brand-clay)" />
          </linearGradient>
          <linearGradient id={core} x1="22" y1="20" x2="44" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--color-brand-gold)" />
            <stop offset="1" stopColor="var(--color-brand-primary)" />
          </linearGradient>
        </defs>

        {/* 装饰副轨道 */}
        <ellipse
          cx="32"
          cy="32"
          rx="27"
          ry="11.5"
          transform="rotate(38 32 32)"
          stroke={`url(#${brand})`}
          strokeWidth="1.1"
          opacity="0.22"
        />
        {/* 主轨道 */}
        <ellipse
          cx="32"
          cy="32"
          rx="26"
          ry="11"
          transform="rotate(-20 32 32)"
          stroke={`url(#${brand})`}
          strokeWidth="1.6"
          opacity="0.5"
        />

        {/* 沿轨道分布的比特方块 */}
        <g fill={`url(#${brand})`}>
          {BITS.map((bit, index) => (
            <rect
              key={index}
              x={bit.x}
              y={bit.y}
              width={bit.s}
              height={bit.s}
              rx={bit.s * 0.28}
              opacity={bit.o}
            />
          ))}
        </g>

        {/* 中心核心：2×2 比特矩阵 */}
        <rect x="22" y="22" width="20" height="20" rx="7" fill={`url(#${core})`} />
        <g fill="var(--color-ink-900)" opacity="0.82">
          <rect x="26.3" y="26.3" width="5" height="5" rx="1.5" />
          <rect x="32.7" y="26.3" width="5" height="5" rx="1.5" />
          <rect x="26.3" y="32.7" width="5" height="5" rx="1.5" />
          <rect x="32.7" y="32.7" width="5" height="5" rx="1.5" />
        </g>
      </svg>

      {withWordmark ? (
        <span className="font-mono text-sm font-semibold tracking-tight text-mist-50">
          React Bits{suffix ? <span className="text-mist-500"> {suffix}</span> : null}
        </span>
      ) : null}
    </span>
  )
}
