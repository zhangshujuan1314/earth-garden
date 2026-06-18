import { useEffect, useRef } from 'react'
import { SEASONS } from '@/data/seasons'
import type { Season } from '@/types/plant'
import { cn } from '@/lib/utils'
import { Play, Pause, Globe2 } from 'lucide-react'

interface SeasonSwitcherProps {
  season: Season
  onChange: (s: Season) => void
  autoPlay: boolean
  onAutoPlayChange: (v: boolean) => void
  autoRotate: boolean
  onAutoRotateChange: (v: boolean) => void
}

export function SeasonSwitcher({
  season,
  onChange,
  autoPlay,
  onAutoPlayChange,
  autoRotate,
  onAutoRotateChange,
}: SeasonSwitcherProps) {
  const timer = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (!autoPlay) {
      if (timer.current) clearInterval(timer.current)
      return
    }
    timer.current = setInterval(() => {
      const idx = SEASONS.findIndex((s) => s.key === season)
      const next = SEASONS[(idx + 1) % SEASONS.length]
      onChange(next.key)
    }, 5000)
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [autoPlay, season, onChange])

  const current = SEASONS.find((s) => s.key === season)!

  return (
    <div className="pointer-events-auto flex flex-col items-center gap-2.5">
      {/* 当前季节描述条 */}
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/60 px-4 py-1.5 text-xs backdrop-blur-md">
        <span className="text-base leading-none">{current.icon}</span>
        <span className="font-semibold text-white">{current.name}季 · {current.nameEn}</span>
        <span className="text-white/40">·</span>
        <span className="text-white/60">{current.months}（北半球）</span>
      </div>

      {/* 控制条 */}
      <div className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-slate-950/70 p-1.5 shadow-2xl backdrop-blur-xl">
        {SEASONS.map((s) => {
          const active = s.key === season
          return (
            <button
              key={s.key}
              onClick={() => onChange(s.key)}
              className={cn(
                'group relative flex h-14 w-16 flex-col items-center justify-center gap-0.5 rounded-xl transition-all duration-300',
                active ? 'scale-105' : 'hover:bg-white/5',
              )}
              style={
                active
                  ? {
                      background: `linear-gradient(135deg, ${s.color}33, ${s.color}11)`,
                      boxShadow: `0 0 24px ${s.color}55, inset 0 0 12px ${s.color}22`,
                      border: `1px solid ${s.color}66`,
                    }
                  : { border: '1px solid transparent' }
              }
            >
              <span className="text-xl leading-none transition-transform group-hover:scale-110">
                {s.icon}
              </span>
              <span
                className={cn(
                  'text-[11px] font-semibold transition-colors',
                  active ? 'text-white' : 'text-white/50',
                )}
              >
                {s.name}
              </span>
              {active && (
                <span
                  className="absolute -bottom-0.5 h-1 w-6 rounded-full"
                  style={{ background: s.color, boxShadow: `0 0 8px ${s.color}` }}
                />
              )}
            </button>
          )
        })}

        <div className="mx-1 h-10 w-px bg-white/10" />

        {/* 自动轮播 */}
        <button
          onClick={() => onAutoPlayChange(!autoPlay)}
          className={cn(
            'flex h-14 w-12 flex-col items-center justify-center gap-0.5 rounded-xl transition-all',
            autoPlay ? 'bg-fuchsia-500/15 text-fuchsia-300' : 'text-white/50 hover:bg-white/5',
          )}
          title="四季自动轮播"
        >
          {autoPlay ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <span className="text-[10px] font-medium">轮播</span>
        </button>

        {/* 地球自转 */}
        <button
          onClick={() => onAutoRotateChange(!autoRotate)}
          className={cn(
            'flex h-14 w-12 flex-col items-center justify-center gap-0.5 rounded-xl transition-all',
            autoRotate ? 'bg-cyan-500/15 text-cyan-300' : 'text-white/50 hover:bg-white/5',
          )}
          title="地球自转"
        >
          <Globe2 className={cn('h-4 w-4', autoRotate && 'animate-spin-slow')} />
          <span className="text-[10px] font-medium">自转</span>
        </button>
      </div>
    </div>
  )
}
