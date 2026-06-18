import { useMemo, useState, useCallback } from 'react'
import { GlobeScene } from '@/components/globe/GlobeScene'
import { EarthControlBar } from '@/components/ui-custom/EarthControlBar'
import { PlantInfoPanel } from '@/components/ui-custom/PlantInfoPanel'
import { UNIQUE_SPECIES as ALL_SPECIES } from '@/data'
import { BIOMES } from '@/data/biomes'
import type { Species, Season, Biome, SpeciesType } from '@/types/plant'
import { Globe2, MousePointerClick } from 'lucide-react'
import './App.css'

function App() {
  const [season, setSeason] = useState<Season>('spring')
  const [selected, setSelected] = useState<Species | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [activeBiomes, setActiveBiomes] = useState<Set<Biome>>(
    () => new Set(BIOMES.map((b) => b.key)),
  )
  const [speciesFilter, setSpeciesFilter] = useState<SpeciesType | 'both'>('both')
  const [autoPlay, setAutoPlay] = useState(false)
  const [autoRotate, setAutoRotate] = useState(false)
  const [showHint, setShowHint] = useState(true)

  // 新控制参数
  const [globeScale, setGlobeScale] = useState(1.0)
  const [markerSize, setMarkerSize] = useState(1.0)
  const [weather, setWeather] = useState({ rain: false, snow: false, wind: false, sand: false })
  const [aurora, setAurora] = useState(true)

  const allSpecies = ALL_SPECIES

  const plantCount = useMemo(() => allSpecies.filter((s) => s.type === 'plant').length, [allSpecies])
  const animalCount = useMemo(() => allSpecies.filter((s) => s.type === 'animal').length, [allSpecies])

  const visibleSpecies = useMemo(
    () =>
      allSpecies.filter(
        (s) =>
          activeBiomes.has(s.biome) &&
          (speciesFilter === 'both' || s.type === speciesFilter),
      ),
    [allSpecies, activeBiomes, speciesFilter],
  )

  const handleSelect = useCallback((s: Species) => {
    setSelected(s)
    setShowHint(false)
  }, [])

  const toggleBiome = useCallback((b: Biome) => {
    setActiveBiomes((prev) => {
      const next = new Set(prev)
      if (next.has(b)) next.delete(b)
      else next.add(b)
      return next
    })
  }, [])

  const resetBiomes = useCallback(() => {
    setActiveBiomes(new Set(BIOMES.map((b) => b.key)))
  }, [])

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950">
      {/* 3D 场景 */}
      <div className="absolute inset-0">
        <GlobeScene
          season={season}
          plants={visibleSpecies}
          selectedId={selected?.id ?? null}
          hoverId={hoverId}
          onSelect={handleSelect}
          onHover={setHoverId}
          autoRotate={autoRotate}
          paused={false}
          onPointerMissed={() => setSelected(null)}
          globeScale={globeScale}
        />
      </div>

      {/* 顶部标题栏 */}
      <header className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4 md:p-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 backdrop-blur-xl">
            <Globe2 className="h-6 w-6 text-cyan-300" />
            <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
            </span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-white md:text-xl">
              地球花园 <span className="text-white/40">Earth Garden</span>
            </h1>
            <p className="text-[11px] text-white/50 md:text-xs">
              {visibleSpecies.length} 种动植物 · 全球主要城市标志性物种
            </p>
          </div>
        </div>
      </header>

      {/* 右上：季节徽章（可选保留或去掉，已移入控制栏） */}
      {/* 隐藏右上角徽章，因为控制栏已有季节选择 */}

      {/* 左下：生态区图例（简化版 - 只显示计数和全部按钮） */}
      <div className="pointer-events-auto absolute bottom-24 left-4 z-20 md:bottom-28 md:left-6">
        <button
          onClick={resetBiomes}
          className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-slate-950/70 px-3 py-1.5 shadow-2xl backdrop-blur-xl text-[11px] font-medium text-white/70 hover:bg-white/10 transition"
        >
          <Globe2 className="h-3.5 w-3.5 text-cyan-300" />
          全部生态区
          <span className="rounded bg-black/30 px-1.5 py-0.5 text-[10px] tabular-nums">{visibleSpecies.length}</span> / {allSpecies.length}
        </button>
      </div>

      {/* 底部居中：全新控制栏 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-4 md:bottom-6">
        <EarthControlBar
          season={season}
          onSeasonChange={setSeason}
          autoPlay={autoPlay}
          onAutoPlayChange={setAutoPlay}
          autoRotate={autoRotate}
          onAutoRotateChange={setAutoRotate}
          globeScale={globeScale}
          onGlobeScaleChange={setGlobeScale}
          markerSize={markerSize}
          onMarkerSizeChange={setMarkerSize}
          weather={weather}
          onWeatherChange={setWeather}
          aurora={aurora}
          onAuroraChange={setAurora}
          speciesFilter={speciesFilter}
          onSpeciesFilterChange={setSpeciesFilter}
          activeBiomes={activeBiomes}
          onBiomeToggle={toggleBiome}
          plantCount={plantCount}
          animalCount={animalCount}
          visibleCount={visibleSpecies.length}
        />
      </div>

      {/* 右侧：物种信息面板 */}
      <PlantInfoPanel plant={selected} globalSeason={season} onClose={() => setSelected(null)} />

      {/* 首次提示 */}
      {showHint && !selected && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 translate-y-16 animate-float-in">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-4 py-2 text-xs text-white/70 backdrop-blur-xl">
            <MousePointerClick className="h-3.5 w-3.5 text-cyan-300" />
            悬停发光植物查看图片 · 点击展开详情
          </div>
        </div>
      )}
    </div>
  )
}

export default App
