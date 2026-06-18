import type { BiomeInfo } from '@/types/plant'

export const BIOMES: BiomeInfo[] = [
  {
    key: 'tropical-rainforest',
    name: '热带雨林',
    nameEn: 'Tropical Rainforest',
    color: '#10b981',
    description: '终年高温多雨，生物多样性最丰富的陆地生态系统',
    icon: '🌴',
  },
  {
    key: 'savanna',
    name: '热带草原',
    nameEn: 'Savanna',
    color: '#eab308',
    description: '干湿季分明，禾草为主散生乔木，大型食草动物天堂',
    icon: '🦒',
  },
  {
    key: 'desert',
    name: '沙漠',
    nameEn: 'Desert',
    color: '#f59e0b',
    description: '降水稀少，昼夜温差大，植物耐旱储水',
    icon: '🌵',
  },
  {
    key: 'mediterranean',
    name: '地中海',
    nameEn: 'Mediterranean',
    color: '#84cc16',
    description: '夏季干热冬季温和多雨，硬叶常绿灌丛为主',
    icon: '🫒',
  },
  {
    key: 'temperate-forest',
    name: '温带森林',
    nameEn: 'Temperate Forest',
    color: '#22c55e',
    description: '四季分明，落叶阔叶林与针阔混交林',
    icon: '🌳',
  },
  {
    key: 'temperate-grassland',
    name: '温带草原',
    nameEn: 'Temperate Grassland',
    color: '#a3e635',
    description: '大陆性气候，半干旱，禾草占优',
    icon: '🌾',
  },
  {
    key: 'boreal-forest',
    name: '北方针叶林',
    nameEn: 'Boreal Forest (Taiga)',
    color: '#0891b2',
    description: '寒温带，云杉冷杉为主的常绿针叶林',
    icon: '🌲',
  },
  {
    key: 'tundra',
    name: '苔原',
    nameEn: 'Tundra',
    color: '#67e8f9',
    description: '极地寒冷，永冻土，低矮苔藓地衣',
    icon: '🪨',
  },
  {
    key: 'alpine',
    name: '高山',
    nameEn: 'Alpine',
    color: '#c4b5fd',
    description: '高海拔，低温强紫外线，低矮垫状植物',
    icon: '⛰️',
  },
  {
    key: 'mangrove',
    name: '红树林',
    nameEn: 'Mangrove',
    color: '#0d9488',
    description: '热带亚热带潮间带，耐盐根系发达',
    icon: '🌊',
  },
  {
    key: 'wetland',
    name: '湿地',
    nameEn: 'Wetland',
    color: '#38bdf8',
    description: '水陆过渡带，挺水浮水沉水植物丰富',
    icon: '🪷',
  },
  {
    key: 'monsoon-forest',
    name: '季雨林',
    nameEn: 'Monsoon Forest',
    color: '#4ade80',
    description: '季风区，雨季繁茂旱季落叶',
    icon: '🍃',
  },
]

export const BIOME_MAP: Record<string, BiomeInfo> = Object.fromEntries(
  BIOMES.map((b) => [b.key, b]),
)

export function getBiome(key: string): BiomeInfo {
  return BIOME_MAP[key] ?? BIOMES[0]
}
