import * as THREE from 'three'
import type { Season } from '@/types/plant'

/**
 * 经纬度转球面 3D 坐标
 * @param lat 纬度 -90~90
 * @param lng 经度 -180~180
 * @param radius 球体半径
 */
export function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180)
  const theta = (lng + 180) * (Math.PI / 180)
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  )
}

/** 季节对应半球偏移：北半球春夏时南半球秋冬，反之亦然 */
export function getOppositeSeason(season: Season): Season {
  const map: Record<Season, Season> = {
    spring: 'autumn',
    summer: 'winter',
    autumn: 'spring',
    winter: 'summer',
  }
  return map[season]
}

/** 根据纬度判断半球 */
export function getHemisphere(lat: number): 'north' | 'south' {
  return lat >= 0 ? 'north' : 'south'
}

/**
 * 给定植物纬度和当前季节，返回该植物"实际体验"的季节
 * 北半球春 → 南半球秋
 */
export function getEffectiveSeason(lat: number, globalSeason: Season): Season {
  return getHemisphere(lat) === 'north' ? globalSeason : getOppositeSeason(globalSeason)
}

/** 线性插值颜色 */
export function lerpColor(a: THREE.Color, b: THREE.Color, t: number): THREE.Color {
  return a.clone().lerp(b, t)
}

/** hex 颜色转 THREE.Color */
export function hexToColor(hex: string): THREE.Color {
  return new THREE.Color(hex)
}
