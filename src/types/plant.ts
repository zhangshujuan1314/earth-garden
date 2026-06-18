/** 动植物统一类型 */

export type SpeciesType = 'plant' | 'animal'

export type AnimalClass =
  | 'mammal' // 哺乳
  | 'bird' // 鸟类
  | 'reptile' // 爬行
  | 'amphibian' // 两栖
  | 'fish' // 鱼类
  | 'insect' // 昆虫
  | 'invertebrate' // 无脊椎

export type Biome =
  | 'tropical-rainforest'
  | 'savanna'
  | 'desert'
  | 'mediterranean'
  | 'temperate-forest'
  | 'temperate-grassland'
  | 'boreal-forest'
  | 'tundra'
  | 'alpine'
  | 'mangrove'
  | 'wetland'
  | 'monsoon-forest'
  | 'ocean' // 海洋（动物用）

export type Season = 'spring' | 'summer' | 'autumn' | 'winter'

export interface SeasonState {
  state: 'flowering' | 'fruiting' | 'deciduous' | 'dormant' | 'evergreen' | 'sprouting'
    | 'active' | 'migrating' | 'hibernating' | 'breeding' | 'hunting'
  temp: number
  precipitation: number
  note: string
}

/** 统一物种接口（植物+动物） */
export interface Species {
  id: string
  type: SpeciesType
  /** 动物纲（仅 animal） */
  animalClass?: AnimalClass
  name: string
  scientificName: string
  region: string
  continent: string
  lat: number
  lng: number
  biome: Biome
  seasons: Record<Season, SeasonState>
  description: string
  color: string
  baseTemp: number
  /** Wikipedia 英文文章标题，用于获取图片（空格用下划线） */
  wikiTitle: string
}

/** 兼容旧 Plant 类型 */
export type Plant = Species

export interface BiomeInfo {
  key: Biome
  name: string
  nameEn: string
  color: string
  description: string
  icon: string
}
