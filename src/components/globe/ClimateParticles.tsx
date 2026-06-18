import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { Season } from '@/types/plant'

interface ClimateParticlesProps {
  season: Season
  radius?: number
  count?: number
}

interface ParticleType {
  color: string
  size: number
  opacity: number
  /** 下落速度 */
  fallSpeed: number
  /** 横向漂移幅度 */
  drift: number
  /** 旋转 */
  spin: number
}

const PARTICLE_CONFIG: Record<Season, ParticleType> = {
  spring: { color: '#f0abfc', size: 0.045, opacity: 0.7, fallSpeed: 0.05, drift: 0.3, spin: 0.5 },
  summer: { color: '#fde047', size: 0.06, opacity: 0.6, fallSpeed: 0.08, drift: 0.1, spin: 0 },
  autumn: { color: '#fb923c', size: 0.07, opacity: 0.85, fallSpeed: 0.12, drift: 0.5, spin: 1.5 },
  winter: { color: '#ffffff', size: 0.05, opacity: 0.9, fallSpeed: 0.07, drift: 0.25, spin: 0.3 },
}

/** 季节气候粒子（围绕地球的球壳层粒子） */
export function ClimateParticles({
  season,
  radius = 2,
  count = 600,
}: ClimateParticlesProps) {
  const ref = useRef<THREE.Points>(null)
  const config = PARTICLE_CONFIG[season]

  // 每个粒子的初始状态（球坐标）
  const { positions, velocities, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocities = new Float32Array(count * 3)
    const phases = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = 2 * Math.PI * Math.random()
      const r = radius * (1.18 + Math.random() * 0.9)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.cos(phi)
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
      // 速度：径向（下落）+ 切向漂移
      velocities[i * 3] = (Math.random() - 0.5) * config.drift
      velocities[i * 3 + 1] = -Math.random() * config.fallSpeed - 0.01
      velocities[i * 3 + 2] = (Math.random() - 0.5) * config.drift
      phases[i] = Math.random() * Math.PI * 2
    }
    return { positions, velocities, phases }
  }, [count, radius, config.drift, config.fallSpeed])

  const color = useMemo(() => new THREE.Color(config.color), [config.color])

  useFrame((state, delta) => {
    if (!ref.current) return
    const time = state.clock.elapsedTime
    const geo = ref.current.geometry
    const pos = geo.attributes.position.array as Float32Array
    const innerR = radius * 1.15
    const outerR = radius * 2.1
    for (let i = 0; i < count; i++) {
      const ix = i * 3
      // 下落
      pos[ix] += velocities[ix] * delta + Math.sin(time + phases[i]) * config.drift * delta * 0.5
      pos[ix + 1] += velocities[ix + 1] * delta
      pos[ix + 2] += velocities[ix + 2] * delta + Math.cos(time + phases[i]) * config.drift * delta * 0.5
      // 距离原点
      const d = Math.sqrt(pos[ix] ** 2 + pos[ix + 1] ** 2 + pos[ix + 2] ** 2)
      // 落到内层或飞出外层 → 重置到外层
      if (d < innerR || d > outerR) {
        const phi = Math.acos(2 * Math.random() - 1)
        const theta = 2 * Math.PI * Math.random()
        const r = outerR * (0.85 + Math.random() * 0.15)
        pos[ix] = r * Math.sin(phi) * Math.cos(theta)
        pos[ix + 1] = r * Math.cos(phi)
        pos[ix + 2] = r * Math.sin(phi) * Math.sin(theta)
      }
    }
    geo.attributes.position.needsUpdate = true
    // 整体缓慢自转
    ref.current.rotation.y += delta * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={config.size}
        sizeAttenuation
        transparent
        opacity={config.opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}
