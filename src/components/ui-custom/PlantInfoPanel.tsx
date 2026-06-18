import { useMemo } from 'react'
import type { Species, Season } from '@/types/plant'
import { SEASONS, getSeason } from '@/data/seasons'
import { getBiome } from '@/data/biomes'
import { getEffectiveSeason, getHemisphere } from '@/lib/geo'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SpeciesImage } from './SpeciesImage'
import { X, MapPin, Thermometer, Droplets, Compass, Sprout, PawPrint } from 'lucide-react'

interface PlantInfoPanelProps {
  plant: Species | null
  globalSeason: Season
  onClose: () => void
}

const STATE_LABEL: Record<string, string> = {
  flowering: '花期', fruiting: '果期', deciduous: '落叶', dormant: '休眠',
  evergreen: '常绿', sprouting: '萌芽',
  active: '活跃', migrating: '迁徙', hibernating: '冬眠', breeding: '繁殖', hunting: '捕猎',
}

const STATE_COLOR: Record<string, string> = {
  flowering: '#f0abfc', fruiting: '#fbbf24', deciduous: '#fb923c', dormant: '#94a3b8',
  evergreen: '#4ade80', sprouting: '#86efac',
  active: '#60a5fa', migrating: '#a78bfa', hibernating: '#cbd5e1',
  breeding: '#f472b6', hunting: '#fb7185',
}

const ANIMAL_CLASS_LABEL: Record<string, string> = {
  mammal: '哺乳类', bird: '鸟类', reptile: '爬行类', amphibian: '两栖类',
  fish: '鱼类', insect: '昆虫', invertebrate: '无脊椎',
}

export function PlantInfoPanel({ plant, globalSeason, onClose }: PlantInfoPanelProps) {
  const effectiveSeason = useMemo(
    () => (plant ? getEffectiveSeason(plant.lat, globalSeason) : globalSeason),
    [plant, globalSeason],
  )
  const biome = useMemo(() => (plant ? getBiome(plant.biome) : null), [plant])

  if (!plant || !biome) return null

  const isAnimal = plant.type === 'animal'
  const currentSeasonInfo = plant.seasons[effectiveSeason]
  const open = !!plant
  const typeIcon = isAnimal ? '🐾' : '🌿'

  return (
    <>
      <div
        className={cn(
          'fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          'fixed right-0 top-0 z-40 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-slate-950/85 shadow-2xl backdrop-blur-2xl transition-transform duration-500 ease-out',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        {/* 顶部图片 + 标题 */}
        <div className="relative">
          {/* 物种大图 */}
          <SpeciesImage
            wikiTitle={plant.wikiTitle}
            alt={plant.name}
            color={plant.color}
            className="h-48 w-full"
            scientificName={plant.scientificName}
          />

          {/* 关闭按钮 */}
          <button
            onClick={onClose}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-black/50 text-white/80 backdrop-blur-md transition hover:bg-black/70 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          {/* 类型角标 */}
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
            <span>{typeIcon}</span>
            {isAnimal ? '动物' : '植物'}
            {isAnimal && plant.animalClass && (
              <span className="ml-1 text-white/60">· {ANIMAL_CLASS_LABEL[plant.animalClass]}</span>
            )}
          </div>

          {/* 标题（叠在图上） */}
          <div className="absolute inset-x-0 bottom-0 p-5">
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ background: plant.color, boxShadow: `0 0 12px ${plant.color}` }}
              />
              <h2 className="text-2xl font-bold text-white drop-shadow-lg">{plant.name}</h2>
            </div>
            <p className="mt-0.5 text-sm italic text-white/70 drop-shadow">
              {plant.scientificName}
            </p>
          </div>
        </div>

        {/* 标签栏 */}
        <div className="flex flex-wrap gap-1.5 border-b border-white/10 px-5 py-3">
          <Badge variant="outline" className="border-white/20 bg-white/5 text-white/80">
            <MapPin className="mr-1 h-3 w-3" />
            {plant.region}
          </Badge>
          <Badge variant="outline" className="border-white/20 bg-white/5 text-white/80">
            {plant.continent}
          </Badge>
          <Badge
            variant="outline"
            className="border-white/20 text-white/80"
            style={{ background: `${biome.color}22`, borderColor: `${biome.color}55` }}
          >
            <span className="mr-1">{biome.icon}</span>
            {biome.name}
          </Badge>
          <Badge variant="outline" className="border-white/20 bg-white/5 text-white/60">
            <Compass className="mr-1 h-3 w-3" />
            {getHemisphere(plant.lat) === 'north' ? '北半球' : '南半球'}
          </Badge>
        </div>

        <ScrollArea className="flex-1 px-5">
          {/* 当前季节大卡片 */}
          <div className="py-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-white/40">
                当前时令
              </span>
              <span className="text-xs text-white/50">
                此地现为「{getSeason(effectiveSeason).name}季」
                {effectiveSeason !== globalSeason && (
                  <span className="ml-1 text-amber-300/80">（与北半球相反）</span>
                )}
              </span>
            </div>
            <div
              className="relative overflow-hidden rounded-xl border p-4"
              style={{
                borderColor: `${plant.color}55`,
                background: `linear-gradient(135deg, ${plant.color}1a, transparent)`,
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{getSeason(effectiveSeason).icon}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-md px-2 py-0.5 text-xs font-bold"
                      style={{
                        background: STATE_COLOR[currentSeasonInfo.state] + '33',
                        color: STATE_COLOR[currentSeasonInfo.state],
                      }}
                    >
                      {STATE_LABEL[currentSeasonInfo.state]}
                    </span>
                    <span className="text-sm text-white/70">
                      {currentSeasonInfo.temp}°C · {currentSeasonInfo.precipitation}mm
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-white/80">{currentSeasonInfo.note}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 四季状态网格 */}
          <div className="pb-4">
            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-white/40">
              四季{isAnimal ? '行为' : '物候'}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {SEASONS.map((s) => {
                const info = plant.seasons[s.key]
                const isCurrent = s.key === effectiveSeason
                return (
                  <div
                    key={s.key}
                    className={cn(
                      'rounded-lg border p-2.5 transition',
                      isCurrent
                        ? 'border-white/40 bg-white/10'
                        : 'border-white/5 bg-white/[0.02]',
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-xs font-semibold text-white/70">
                        <span>{s.icon}</span>
                        {s.name}
                      </span>
                      <span
                        className="text-[10px] font-bold"
                        style={{ color: STATE_COLOR[info.state] }}
                      >
                        {STATE_LABEL[info.state]}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center gap-2 text-[11px] text-white/50">
                      <span className="flex items-center gap-0.5">
                        <Thermometer className="h-2.5 w-2.5" />
                        {info.temp}°
                      </span>
                      <span className="flex items-center gap-0.5">
                        <Droplets className="h-2.5 w-2.5" />
                        {info.precipitation}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-tight text-white/55">
                      {info.note}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 简介 */}
          <div className="pb-5">
            <span className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-white/40">
              {isAnimal ? <PawPrint className="h-3 w-3" /> : <Sprout className="h-3 w-3" />}
              物种简介
            </span>
            <p className="text-sm leading-relaxed text-white/75">{plant.description}</p>
          </div>

          {/* 坐标 */}
          <div className="mb-5 rounded-lg border border-white/5 bg-white/[0.02] p-3 text-[11px] text-white/40">
            <div className="flex justify-between">
              <span>纬度 {plant.lat.toFixed(2)}°</span>
              <span>经度 {plant.lng.toFixed(2)}°</span>
              <span>年均温 {plant.baseTemp}°C</span>
            </div>
          </div>
        </ScrollArea>
      </aside>
    </>
  )
}
