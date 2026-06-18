import type { Season } from '@/types/plant'

export interface SeasonConfig {
  key: Season
  name: string
  nameEn: string
  /** 月份范围（北半球） */
  months: string
  /** 主题色 */
  color: string
  /** 大气基色 */
  atmosphereColor: string
  /** 海洋色调 */
  oceanTint: string
  /** 背景星场色 */
  bgColor: string
  /** 气候粒子类型 */
  particle: 'pollen' | 'sunray' | 'leaf' | 'snow'
  /** 太阳光强度 */
  sunIntensity: number
  /** 太阳色温 */
  sunColor: string
  /** 简介 */
  description: string
  icon: string
}

export const SEASONS: SeasonConfig[] = [
  {
    key: 'spring',
    name: '春',
    nameEn: 'Spring',
    months: '3-5月',
    color: '#f0abfc',
    atmosphereColor: '#a5f3fc',
    oceanTint: '#0ea5e9',
    bgColor: '#0c0a1a',
    particle: 'pollen',
    sunIntensity: 1.2,
    sunColor: '#fff7ed',
    description: '万物复苏，新芽萌发，花朵绽放，花粉随风飘散',
    icon: '🌸',
  },
  {
    key: 'summer',
    name: '夏',
    nameEn: 'Summer',
    months: '6-8月',
    color: '#fbbf24',
    atmosphereColor: '#fde68a',
    oceanTint: '#0284c7',
    bgColor: '#0a0f1f',
    particle: 'sunray',
    sunIntensity: 1.5,
    sunColor: '#fef3c7',
    description: '生机鼎盛，阳光炽烈，雨水丰沛，植物繁茂生长',
    icon: '☀️',
  },
  {
    key: 'autumn',
    name: '秋',
    nameEn: 'Autumn',
    months: '9-11月',
    color: '#fb923c',
    atmosphereColor: '#fdba74',
    oceanTint: '#0369a1',
    bgColor: '#1a0f08',
    particle: 'leaf',
    sunIntensity: 1.0,
    sunColor: '#fed7aa',
    description: '层林尽染，果实成熟，落叶纷飞，色彩斑斓',
    icon: '🍂',
  },
  {
    key: 'winter',
    name: '冬',
    nameEn: 'Winter',
    months: '12-2月',
    color: '#7dd3fc',
    atmosphereColor: '#bae6fd',
    oceanTint: '#075985',
    bgColor: '#050810',
    particle: 'snow',
    sunIntensity: 0.7,
    sunColor: '#e0f2fe',
    description: '万物休眠，白雪皑皑，寒风凛冽，静待新生',
    icon: '❄️',
  },
]

export const SEASON_MAP: Record<Season, SeasonConfig> = Object.fromEntries(
  SEASONS.map((s) => [s.key, s]),
) as Record<Season, SeasonConfig>

export function getSeason(key: Season): SeasonConfig {
  return SEASON_MAP[key]
}
