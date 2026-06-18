import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
  Globe2,
  Sun,
  Cloud,
  Snowflake,
  Wind,
  Mountain,
  RotateCcw,
  Eye,
  Layers,
} from 'lucide-react'
import type { Biome, Season, SpeciesType } from '@/types/plant'

// ===== 类型定义 =====

type Weather = { rain: boolean; snow: boolean; wind: boolean; sand: boolean }

interface DropdownOption {
  key: string
  label: string
  icon?: React.ReactNode
}

interface ControlBarProps {
  season: Season
  onSeasonChange: (s: Season) => void
  autoPlay: boolean
  onAutoPlayChange: (v: boolean) => void
  autoRotate: boolean
  onAutoRotateChange: (v: boolean) => void
  globeScale: number
  onGlobeScaleChange: (v: number) => void
  markerSize: number
  onMarkerSizeChange: (v: number) => void
  weather: Weather
  onWeatherChange: (w: Weather) => void
  aurora: boolean
  onAuroraChange: (v: boolean) => void
  speciesFilter: SpeciesType | 'both'
  onSpeciesFilterChange: (f: SpeciesType | 'both') => void
  activeBiomes: Set<Biome>
  onBiomeToggle: (b: Biome) => void
  plantCount: number
  animalCount: number
  visibleCount: number
}

// ===== 常量 =====

const REGIONS: DropdownOption[] = [
  { key: 'global', label: '全球', icon: <Globe2 className="h-3.5 w-3.5" /> },
  { key: 'asia', label: '亚洲' },
  { key: 'europe', label: '欧洲' },
  { key: 'africa', label: '非洲' },
  { key: 'namerica', label: '北美洲' },
  { key: 'samerica', label: '南美洲' },
  { key: 'oceania', label: '大洋洲' },
  { key: 'polar', label: '极地' },
]

const CLIMATES: DropdownOption[] = [
  { key: 'tropical', label: '热带' },
  { key: 'subtropical', label: '亚热带' },
  { key: 'temperate', label: '温带' },
  { key: 'mediterranean', label: '地中海' },
  { key: 'continental', label: '大陆性' },
  { key: 'oceanic', label: '海洋性' },
  { key: 'arid', label: '干旱' },
  { key: 'alpine', label: '高山' },
  { key: 'polar', label: '极地' },
]

const ELEVATIONS: DropdownOption[] = [
  { key: 'all', label: '全部海拔' },
  { key: 'lowland', label: '低地 <500m' },
  { key: 'midland', label: '中海拔 500~1500m' },
  { key: 'highland', label: '高原 1500~3000m' },
  { key: 'mountain', label: '高山 >3000m' },
]

// ===== 子组件 =====

/** 可交互下拉选择器 */
function Dropdown({
  value,
  options,
  onChange,
}: {
  value: string
  options: DropdownOption[]
  onChange: (v: string) => void
}) {
  const [open, setOpen] = useState(false)
  const current = options.find((o) => o.key === value)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-xs font-medium text-white/80 backdrop-blur-sm transition hover:bg-white/10"
      >
        {current?.icon}
        <span>{current?.label}</span>
        <svg className="h-3 w-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div className="absolute bottom-full left-0 z-50 mb-1 min-w-[120px] rounded-lg border border-white/10 bg-slate-900/95 p-1 shadow-2xl backdrop-blur-xl">
          {options.map((opt) => (
            <button
              key={opt.key}
              onMouseDown={() => {
                onChange(opt.key)
                setOpen(false)
              }}
              className={cn(
                'flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-xs transition',
                opt.key === value
                  ? 'bg-cyan-500/20 text-cyan-200'
                  : 'text-white/70 hover:bg-white/10',
              )}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/** 滑块 */
function Slider({
  value,
  min = 0,
  max = 1,
  step = 0.01,
  onChange,
  label,
}: {
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (v: number) => void
  label: string
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="whitespace-nowrap text-[11px] text-white/60">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="h-1.5 flex-1 accent-cyan-400"
      />
      <span className="w-8 text-right font-mono text-xs tabular-nums text-cyan-300">
        {value.toFixed(1)}
      </span>
    </div>
  )
}

/** 天气复选框组 */
function WeatherToggles({
  weather,
  onChange,
}: {
  weather: Weather
  onChange: (w: Weather) => void
}) {
  const items: Array<{ key: keyof Weather; label: string; icon: React.ReactNode }> = [
    { key: 'rain', label: '雨', icon: <Cloud className="h-3 w-3" /> },
    { key: 'snow', label: '雪', icon: <Snowflake className="h-3 w-3" /> },
    { key: 'wind', label: '风', icon: <Wind className="h-3 w-3" /> },
    { key: 'sand', label: '沙', icon: <Mountain className="h-3 w-3" /> },
  ]
  return (
    <div className="flex items-center gap-2">
      <Sun className="h-3.5 w-3.5 text-yellow-400" />
      <span className="text-[11px] text-white/50">天气</span>
      {items.map((item) => (
        <button
          key={item.key}
          onClick={() => onChange({ ...weather, [item.key]: !weather[item.key] })}
          className={cn(
            'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] transition',
            weather[item.key]
              ? 'bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/40'
              : 'text-white/40 hover:bg-white/5',
          )}
        >
          {item.icon}
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  )
}

/** 开关按钮 */
function ToggleButton({
  checked,
  onChange,
  icon,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium transition',
        checked
          ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
          : 'text-white/40 hover:bg-white/5',
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  )
}

// ===== 主组件 =====

export function EarthControlBar({
  season,
  onSeasonChange,
  autoPlay,
  onAutoPlayChange,
  autoRotate,
  onAutoRotateChange,
  globeScale,
  onGlobeScaleChange,
  markerSize,
  onMarkerSizeChange,
  weather,
  onWeatherChange,
  aurora,
  onAuroraChange,
  speciesFilter,
  onSpeciesFilterChange,
  activeBiomes,
  plantCount,
  animalCount,
  visibleCount,
}: ControlBarProps) {
  const [region, setRegion] = useState('global')
  const [climate, setClimate] = useState('tropical')
  const [elevation, setElevation] = useState('all')

  const SEASON_INFO: Record<Season, { icon: string; name: string }> = {
    spring: { icon: '🌸', name: '春季' },
    summer: { icon: '☀️', name: '夏季' },
    autumn: { icon: '🍂', name: '秋季' },
    winter: { icon: '❄️', name: '冬季' },
  }

  return (
    <div className="pointer-events-auto mx-auto flex max-w-2xl flex-col gap-1.5 rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-2.5 shadow-2xl backdrop-blur-xl">
      {/* 第一行：地区 / 气候 / 海拔 筛选 + 计数 */}
      <div className="flex flex-wrap items-center gap-2">
        <Dropdown value={region} options={REGIONS} onChange={setRegion} />
        <Dropdown value={climate} options={CLIMATES} onChange={setClimate} />
        <Dropdown value={elevation} options={ELEVATIONS} onChange={setElevation} />
        <div className="ml-auto flex items-center gap-1 text-[10px] text-white/50">
          <Globe2 className="h-3 w-3 text-cyan-300" />
          <span className="font-mono tabular-nums text-cyan-300">{visibleCount}</span>
          <span>/ {plantCount + animalCount}</span>
          <span className="text-white/30">· 生态区 {activeBiomes.size}</span>
        </div>
      </div>

      {/* 第二行：滑块 + 天气 + 开关 */}
      <div className="flex flex-wrap items-end gap-3">
        <Slider
          value={globeScale}
          onChange={onGlobeScaleChange}
          label="地球"
          min={0.4}
          max={2}
          step={0.05}
        />
        <Slider
          value={markerSize}
          onChange={onMarkerSizeChange}
          label="大小"
          min={0.3}
          max={2.5}
          step={0.1}
        />
        <WeatherToggles weather={weather} onChange={onWeatherChange} />
        <ToggleButton
          checked={autoRotate}
          onChange={onAutoRotateChange}
          icon={<RotateCcw className="h-3.5 w-3.5" />}
          label="旋转"
        />
        <ToggleButton
          checked={aurora}
          onChange={onAuroraChange}
          icon={<Eye className="h-3.5 w-3.5" />}
          label="极光"
        />
      </div>

      {/* 第三行：物种类型 + 季节 + 轮播 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 rounded-lg bg-white/5 px-2.5 py-1">
          <Layers className="h-3.5 w-3.5 text-cyan-300" />
          <span className="text-[10px] text-white/50">显示</span>
          <button
            onClick={() => onSpeciesFilterChange('both')}
            className={cn(
              'rounded-md px-2 py-0.5 text-[11px] font-medium transition',
              speciesFilter === 'both'
                ? 'bg-cyan-500/25 text-cyan-200 ring-1 ring-cyan-400/40'
                : 'text-white/50 hover:bg-white/10',
            )}
          >
            全部 <span className="ml-1 text-white/30">({plantCount + animalCount})</span>
          </button>
          <button
            onClick={() => onSpeciesFilterChange('plant')}
            className={cn(
              'rounded-md px-2 py-0.5 text-[11px] font-medium transition',
              speciesFilter === 'plant'
                ? 'bg-green-500/25 text-green-200 ring-1 ring-green-400/40'
                : 'text-white/50 hover:bg-white/10',
            )}
          >
            🌿 植物 <span className="ml-1 text-white/30">({plantCount})</span>
          </button>
          <button
            onClick={() => onSpeciesFilterChange('animal')}
            className={cn(
              'rounded-md px-2 py-0.5 text-[11px] font-medium transition',
              speciesFilter === 'animal'
                ? 'bg-orange-500/25 text-orange-200 ring-1 ring-orange-400/40'
                : 'text-white/50 hover:bg-white/10',
            )}
          >
            🐾 动物 <span className="ml-1 text-white/30">({animalCount})</span>
          </button>
        </div>

        {/* 季节快捷切换 */}
        <div className="flex items-center gap-1">
          {(Object.entries(SEASON_INFO) as [Season, (typeof SEASON_INFO)[Season]][]).map(
            ([key, info]) => (
              <button
                key={key}
                onClick={() => onSeasonChange(key)}
                className={cn(
                  'flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition',
                  season === key
                    ? 'bg-gradient-to-br from-purple-500/25 to-pink-500/15 text-white ring-1 ring-purple-400/40 shadow-lg'
                    : 'text-white/50 hover:bg-white/5',
                )}
              >
                <span>{info.icon}</span>
                <span className="hidden sm:inline">{info.name}</span>
              </button>
            ),
          )}
        </div>

        {/* 自动轮播 */}
        <button
          onClick={() => onAutoPlayChange(!autoPlay)}
          className={cn(
            'rounded-lg px-2 py-1 text-[10px] font-medium transition',
            autoPlay ? 'bg-fuchsia-500/20 text-fuchsia-300' : 'text-white/50 hover:bg-white/5',
          )}
        >
          {autoPlay ? '⏸' : '▶'} 轮播
        </button>
      </div>
    </div>
  )
}
