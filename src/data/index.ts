import { PLANTS } from './plants'
import { ANIMALS } from './animals'
import { CITY_SPECIES_AE } from './city-species-ae'
import { CITY_SPECIES_AO } from './city-species-ao'
import type { Species } from '@/types/plant'

/** 全部物种（植物基础 + 动物基础 + 城市标志性物种） */
export const ALL_SPECIES: Species[] = [
  ...PLANTS,
  ...ANIMALS,
  ...CITY_SPECIES_AE,
  ...CITY_SPECIES_AO,
]

/** 按 ID 去重（防止 Agent 数据与基础数据冲突） */
export const UNIQUE_SPECIES: Species[] = (() => {
  const seen = new Set<string>()
  const result: Species[] = []
  for (const s of ALL_SPECIES) {
    if (!seen.has(s.id)) {
      seen.add(s.id)
      result.push(s)
    }
  }
  return result
})()

export { PLANTS, ANIMALS, CITY_SPECIES_AE, CITY_SPECIES_AO }
