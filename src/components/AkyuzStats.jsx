import { useEffect, useState } from 'react'
import { branches } from '../data/branches'

const SESSION_KEY = 'akyuz-home-stats-animated'

const stats = [
  { label: 'Toplam Taşıma Aracı', value: 148, suffix: '+', icon: 'truck' },
  { label: 'Tamamlanan Teslimat', value: 12850, suffix: '+', icon: 'delivery' },
  { label: 'Şube Sayısı', value: branches.length, suffix: '', icon: 'branch' },
]

const formatNumber = (value) => new Intl.NumberFormat('tr-TR').format(value)

/** Apple-tarzı minimal truck — line + yumuşak dolgu */
function IconTruck({ gradId }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" aria-hidden>
      <defs>
        <linearGradient id={`${gradId}-f`} x1="6" y1="4" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B96F5" stopOpacity="0.22" />
          <stop offset="1" stopColor="#5C6ADB" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={`${gradId}-s`} x1="4" y1="8" x2="20" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#9AA6FF" />
          <stop offset="1" stopColor="#6F7DFF" />
        </linearGradient>
      </defs>
      <rect x="2.5" y="9.5" width="12" height="7.5" rx="2" fill={`url(#${gradId}-f)`} stroke={`url(#${gradId}-s)`} strokeWidth="1.75" strokeLinejoin="round" />
      <path
        d="M14.5 11h4.8l2.2 6.5h-7V11z"
        fill={`url(#${gradId}-f)`}
        stroke={`url(#${gradId}-s)`}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="18.5" r="2.25" fill="none" stroke={`url(#${gradId}-s)`} strokeWidth="1.75" />
      <circle cx="17.2" cy="18.5" r="2.25" fill="none" stroke={`url(#${gradId}-s)`} strokeWidth="1.75" />
      <path d="M2.5 17.75h17" stroke={`url(#${gradId}-s)`} strokeWidth="1.75" strokeLinecap="round" opacity="0.45" />
    </svg>
  )
}

/** Paket + onay işareti — teslim tamamlandı hissi */
function IconDelivery({ gradId }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[56%] w-[56%]" aria-hidden>
      <defs>
        <linearGradient id={`${gradId}-f`} x1="4" y1="6" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B96F5" stopOpacity="0.2" />
          <stop offset="1" stopColor="#5C6ADB" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`${gradId}-s`} x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5AFFF" />
          <stop offset="1" stopColor="#6F7DFF" />
        </linearGradient>
      </defs>
      <path
        d="M5 8.5h14a1.5 1.5 0 011.5 1.5v9a1.5 1.5 0 01-1.5 1.5H5a1.5 1.5 0 01-1.5-1.5v-9A1.5 1.5 0 015 8.5z"
        fill={`url(#${gradId}-f)`}
        stroke={`url(#${gradId}-s)`}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M4.5 8.5L12 4.5l7.5 4" stroke={`url(#${gradId}-s)`} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      <path d="M9 14.5l2 2 5-6" stroke={`url(#${gradId}-s)`} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  )
}

/** Şube — yapı grid + cephe */
function IconBranch({ gradId }) {
  const s = `url(#${gradId}-s)`
  const f = `url(#${gradId}-f)`
  return (
    <svg viewBox="0 0 24 24" className="h-[56%] w-[56%]" aria-hidden>
      <defs>
        <linearGradient id={`${gradId}-f`} x1="5" y1="6" x2="19" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B96F5" stopOpacity="0.2" />
          <stop offset="1" stopColor="#5C6ADB" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={`${gradId}-s`} x1="6" y1="5" x2="18" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5AFFF" />
          <stop offset="1" stopColor="#6F7DFF" />
        </linearGradient>
      </defs>
      <rect
        x="4.25"
        y="6.25"
        width="15.5"
        height="14"
        rx="2.35"
        fill={f}
        stroke={s}
        strokeWidth="1.75"
      />
      <path d="M4.25 10.25h15.5" stroke={s} strokeWidth="1.5" opacity="0.38" strokeLinecap="round" />
      {[12, 16.05].flatMap((y) =>
        [7.65, 12.95].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="2.85" height="2.85" rx="0.65" stroke={s} strokeWidth="1.75" fill="none" opacity="0.88" />)),
      )}
    </svg>
  )
}

function StatIcon({ type, uid }) {
  const gradId = `stat-${uid}`
  switch (type) {
    case 'delivery':
      return <IconDelivery gradId={gradId} />
    case 'branch':
      return <IconBranch gradId={gradId} />
    case 'truck':
    default:
      return <IconTruck gradId={gradId} />
  }
}

function AkyuzStats() {
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    const hasAnimated = sessionStorage.getItem(SESSION_KEY) === 'true'
    if (hasAnimated) {
      setCounts(stats.map((item) => item.value))
      return undefined
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setCounts(stats.map((item) => item.value))
      sessionStorage.setItem(SESSION_KEY, 'true')
      return undefined
    }

    sessionStorage.setItem(SESSION_KEY, 'true')
    const duration = 1700
    const startTime = performance.now()

    let frameId = 0
    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - (1 - progress) ** 3

      setCounts(stats.map((item) => Math.round(item.value * eased)))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate)
      }
    }

    frameId = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(frameId)
  }, [])

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {stats.map((item, index) => {
        const uid = `${index}-${item.icon}`
        return (
          <article
            key={item.label}
            className="group flex items-center gap-6 rounded-2xl border border-white/10 bg-white/5 px-5 py-8 shadow-premium backdrop-blur-sm transition-shadow duration-300 ease-out hover:shadow-[0_22px_52px_-18px_rgba(11,18,61,0.42)] md:gap-8 md:px-6 md:py-9"
          >
            <div className="relative shrink-0">
              <div
                className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center overflow-hidden rounded-[1.35rem] border border-white/[0.14] bg-gradient-to-br from-white/[0.14] via-white/[0.06] to-white/[0.03] shadow-[0_10px_32px_-8px_rgba(8,12,42,0.55),inset_0_1px_0_0_rgba(255,255,255,0.16),inset_0_-1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-md transition-all duration-300 ease-out [transform:translateZ(0)] before:pointer-events-none before:absolute before:inset-0 before:rounded-[1.35rem] before:bg-[radial-gradient(120%_80%_at_30%_0%,rgba(149,159,255,0.14),transparent_62%)] after:pointer-events-none after:absolute after:inset-[1px] after:rounded-[1.28rem] after:ring-1 after:ring-inset after:ring-white/[0.06] motion-safe:group-hover:scale-[1.03] motion-safe:group-hover:shadow-[0_16px_40px_-10px_rgba(10,16,55,0.65),inset_0_1px_0_0_rgba(255,255,255,0.2)] md:h-[4.85rem] md:w-[4.85rem] lg:h-[5.1rem] lg:w-[5.1rem]"
              >
                <div className="relative z-[1] flex h-full w-full items-center justify-center transition-opacity duration-300 group-hover:opacity-[0.96]">
                  <StatIcon type={item.icon} uid={uid} />
                </div>
              </div>
            </div>
            <div className="min-w-0 flex-1 text-left">
              <p className="text-3xl font-extrabold tracking-tight text-brand-accent md:text-4xl lg:text-[2.5rem] lg:leading-none">
                {formatNumber(counts[index])}
                {item.suffix}
              </p>
              <p className="mt-2 text-xs font-medium uppercase leading-snug tracking-[0.12em] text-white/75 md:text-sm">
                {item.label}
              </p>
            </div>
          </article>
        )
      })}
    </div>
  )
}

export default AkyuzStats
