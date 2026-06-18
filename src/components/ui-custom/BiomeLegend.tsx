import { BIOMES } from '@/data/biomes'
import type { Biome, SpeciesType } from '@/types/plant'
import { cn } from '@/lib/utils'
import { Layers, RotateCcw, Leaf, PawPrint } from 'lucide-react'

interface BiomeLegendProps {
  activeBiomes: Set<Biome>
  onToggle: (b: Biome) => void
  onReset: () => void
  totalCount: number
  visibleCount: number
  /** 显示类型：plant / animal / both */
  speciesFilter: SpeciesType | 'both'
  onSpeciesFilterChange: (f: SpeciesType | 'both') => void
  plantCount: number
  animalCount: number
}

export function BiomeLegend({
  activeBiomes,
  onToggle,
  onReset,
  totalCount,
  visibleCount,
  speciesFilter,
  onSpeciesFilterChange,
  plantCount,
  animalCount,
}: BiomeLegendProps) {
  const allActive = activeBiomes.size === BIOMES.length

  return (
    <div className="pointer-events-auto w-56 rounded-2xl border border-white/10 bg-slate-950/70 p-3 shadow-2xl backdrop-blur-xl">
      {/* 类型筛选 */}
      <div className="mb-2.5 flex items-center gap-1">
        <FilterChip
          active={speciesFilter === 'both'}
          onClick={() => onSpeciesFilterChange('both')}
          icon={null}
          label="全部"
          count={plantCount + animalCount}
        />
        <FilterChip
          active={speciesFilter === 'plant'}
          onClick={() => onSpeciesFilterChange('plant')}
          icon={<Leaf className="h-3 w-3" />}
          label="植物"
          count={plantCount}
        />
        <FilterChip
          active={speciesFilter === 'animal'}
          onClick={() => onSpeciesFilterChange('animal')}
          icon={<PawPrint className="h-3 w-3" />}
          label="动物"
          count={animalCount}
        />
      </div>

      <div className="mb-2 flex items-center justify-between border-t border-white/10 pt-2">
        <div className="flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-cyan-300" />
          <span className="text-xs font-semibold text-white/80">生态区</span>
        </div>
        <button
          onClick={onReset}
          disabled={allActive}
          className={cn(
            'flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] transition',
            allActive
              ? 'cursor-default text-white/20'
              : 'text-white/50 hover:bg-white/10 hover:text-white',
          )}
        >
          <RotateCcw className="h-2.5 w-2.5" />
          全部
        </button>
      </div>

      <div className="space-y-0.5">
        {BIOMES.map((b) => {
          const active = activeBiomes.has(b.key)
          return (
            <button
              key={b.key}
              onClick={() => onToggle(b.key)}
              className={cn(
                'flex w-full items-center gap-2 rounded-md px-2 py-1 text-left transition',
                active ? 'hover:bg-white/5' : 'opacity-30 hover:opacity-50',
              )}
            >
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full transition"
                style={{
                  background: b.color,
                  boxShadow: active ? `0 0 6px ${b.color}` : 'none',
                }}
              />
              <span className="text-[11px]">{b.icon}</span>
              <span className="flex-1 truncate text-[11px] text-white/75">{b.name}</span>
              {!active && <span className="text-[9px] text-white/30">隐藏</span>}
            </button>
          )
        })}
      </div>

      <div className="mt-2 border-t border-white/10 pt-2 text-[10px] text-white/40">
        显示 <span className="font-semibold text-white/70">{visibleCount}</span> / {totalCount} 种
      </div>
    </div>
  )
}

function FilterChip({
  active,
  onClick,
  icon,
  label,
  count,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
  count: number
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-1 items-center justify-center gap-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition',
        active
          ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/40'
          : 'text-white/50 hover:bg-white/5',
      )}
    >
      {icon}
      {label}
      <span className="ml-0.5 rounded bg-black/30 px-1 text-[9px]">{count}</span>
    </button>
  )
}
