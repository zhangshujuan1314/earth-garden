import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import type { SpeciesType, AnimalClass } from '@/types/plant'

interface PlantModel3DProps {
  type: SpeciesType
  animalClass?: AnimalClass
  color: string
  scale: number
  selected: boolean
}

/**
 * 低多边形 3D 物种模型
 * 用基础几何体组合成可识别的植物/动物形态，参考用户截图：
 *   - 锥形绿树（针叶树）：圆柱干 + 多层锥形冠
 *   - 球形花朵：细茎 + 花瓣球环 + 花心
 *   - 灌木：低矮多球簇
 *   - 仙人掌：粗柱 + 分枝
 *   - 棕榈：高杆 + 羽叶
 * 动物用简化几何暗示形态。
 */
export function PlantModel3D({ type, animalClass, color, scale, selected }: PlantModel3DProps) {
  const groupRef = useRef<THREE.Group>(null)
  const c = useMemo(() => new THREE.Color(color), [color])
  const [t] = useState(() => Math.random() * Math.PI * 2)

  useFrame((state) => {
    if (!groupRef.current) return
    // 微微摇摆
    groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8 + t) * 0.05
    if (selected) {
      const s = scale * 1.2 + Math.sin(state.clock.elapsedTime * 4) * 0.1
      groupRef.current.scale.setScalar(s)
    }
  })

  const isAnimal = type === 'animal'
  const emissiveIntensity = selected ? 1.5 : 0.7

  return (
    <group ref={groupRef} scale={scale}>
      {isAnimal ? (
        <AnimalModel animalClass={animalClass} color={c} emissiveIntensity={emissiveIntensity} />
      ) : (
        <PlantGeometry color={c} emissiveIntensity={emissiveIntensity} />
      )}
    </group>
  )
}

// ============================================================
//  植物几何体
// ============================================================

/** 根据颜色 HSL 自动选择植物形态 */
function PlantGeometry({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  const hsl = { h: 0, s: 0, l: 0 }
  color.getHSL(hsl)
  const hueDeg = hsl.h * 360

  let shape: 'tree' | 'flower' | 'bush' | 'cactus' = 'tree'

  if (hueDeg >= 60 && hueDeg <= 150) {
    // 黄绿色系 → 树
    shape = 'tree'
  } else if (hueDeg >= 280 || hueDeg <= 30) {
    // 红粉紫色系 → 花
    shape = 'flower'
  } else if (hueDeg >= 25 && hueDeg <= 55) {
    // 橙黄色系 → 花（向日葵型）
    shape = 'flower'
  } else if (hueDeg >= 150 && hueDeg <= 200) {
    // 青蓝色系 → 灌木
    shape = 'bush'
  } else if (hsl.l > 0.6) {
    shape = 'flower'
  } else if (hsl.l < 0.35) {
    shape = 'cactus'
  }

  switch (shape) {
    case 'tree':
      return <TreeModel color={color} emissiveIntensity={emissiveIntensity} />
    case 'flower':
      return <FlowerModel color={color} emissiveIntensity={emissiveIntensity} />
    case 'bush':
      return <BushModel color={color} emissiveIntensity={emissiveIntensity} />
    case 'cactus':
      return <CactusModel color={color} emissiveIntensity={emissiveIntensity} />
    default:
      return <TreeModel color={color} emissiveIntensity={emissiveIntensity} />
  }
}

// ---- 针叶树：圆柱干 + 多层锥形冠 ----
function TreeModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  const trunkColor = new THREE.Color('#5d4037')
  const leafColor = color.clone()
  return (
    <group>
      {/* 树干 */}
      <mesh position={[0, 0.012, 0]}>
        <cylinderGeometry args={[0.005, 0.008, 0.05, 5]} />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>
      {/* 树冠：3 层锥形（从小到大向上堆叠）—— 缩小50%以支持300+标记 */}
      <mesh position={[0, 0.038, 0]}>
        <coneGeometry args={[0.02, 0.035, 6]} />
        <meshStandardMaterial
          color={leafColor}
          emissive={leafColor}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[0, 0.055, 0]}>
        <coneGeometry args={[0.015, 0.028, 6]} />
        <meshStandardMaterial
          color={leafColor}
          emissive={leafColor}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <coneGeometry args={[0.011, 0.022, 6]} />
        <meshStandardMaterial
          color={leafColor}
          emissive={leafColor}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
          roughness={0.85}
        />
      </mesh>
    </group>
  )
}

// ---- 阔叶树：圆柱干 + 球形冠 ----
function BroadleafTreeModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  const trunkColor = new THREE.Color('#5d4037')
  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.004, 0.006, 0.04, 5]} />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.048, 0]}>
        <sphereGeometry args={[0.024, 8, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
          roughness={0.9}
        />
      </mesh>
    </group>
  )
}

// ---- 花朵：茎 + 花瓣环 + 花心 ----
function FlowerModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  const petalCount = 6
  const stemColor = new THREE.Color('#228B22')
  const centerColor = new THREE.Color('#FFEB3B')

  return (
    <group>
      {/* 茎 */}
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.0015, 0.002, 0.02, 4]} />
        <meshStandardMaterial color={stemColor} roughness={0.9} />
      </mesh>
      {/* 花瓣环 */}
      {[...Array(petalCount)].map((_, i) => {
        const angle = (i / petalCount) * Math.PI * 2
        const r = 0.012
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, 0.02, Math.sin(angle) * r]}
            rotation={[0, 0, angle + Math.PI / 2]}
          >
            <sphereGeometry args={[0.007, 6, 6]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={emissiveIntensity}
              toneMapped={false}
            />
          </mesh>
        )
      })}
      {/* 花心 */}
      <mesh position={[0, 0.028, 0]}>
        <sphereGeometry args={[0.006, 8, 8]} />
        <meshStandardMaterial
          color={centerColor}
          emissive={centerColor}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

// ---- 灌木：低矮多球簇 ----
function BushModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  const darkColor = color.clone().multiplyScalar(0.55)
  // 用固定 seed 避免每次渲染都重新随机
  const spheres = useMemo(() => {
    const seed = color.getHexString()
    let s = 0
    for (let i = 0; i < seed.length; i++) s = s * 31 + seed.charCodeAt(i)
    const rand = () => {
      s = (s * 9301 + 49297) % 233280
      return s / 233280
    }
    return [...Array(7)].map((_, i) => ({
      u: ((i % 3) - 1) * 0.018,
      v: (Math.floor(i / 3) - 0.5) * 0.018,
      y: 0.015 + rand() * 0.01,
      r: 0.012 + rand() * 0.008,
      isDark: i === 3,
    }))
  }, [color])

  return (
    <group>
      {spheres.map((sp, i) => (
        <mesh key={i} position={[sp.u, sp.y, sp.v]}>
          <sphereGeometry args={[sp.r, 8, 8]} />
          <meshStandardMaterial
            color={sp.isDark ? darkColor : color}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}

// ---- 仙人掌：粗柱 + 分枝 ----
function CactusModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  const bodyColor = new THREE.Color('#166534')
  const emissiveColor = new THREE.Color('#22c55e')
  return (
    <group>
      {/* 主体 */}
      <mesh position={[0, 0.035, 0]}>
        <cylinderGeometry args={[0.015, 0.018, 0.07, 8]} />
        <meshStandardMaterial
          color={bodyColor}
          emissive={emissiveColor}
          emissiveIntensity={0.3}
          roughness={0.95}
        />
      </mesh>
      {/* 分枝 */}
      {[...Array(3)].map((_, i) => {
        const angle = (i / 3) * Math.PI * 2
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * 0.02, 0.04, Math.sin(angle) * 0.02]}
            rotation={[0.3, 0, angle + Math.PI / 4]}
          >
            <cylinderGeometry args={[0.005, 0.006, 0.025, 6]} />
            <meshStandardMaterial color={bodyColor} roughness={0.95} />
          </mesh>
        )
      })}
      {/* 顶部小花 */}
      <mesh position={[0, 0.075, 0]}>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

// ---- 棕榈树：高杆 + 羽叶 ----
function PalmModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  const trunkColor = new THREE.Color('#8B4513')
  return (
    <group>
      {/* 高杆 */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.005, 0.008, 0.1, 8]} />
        <meshStandardMaterial color={trunkColor} roughness={0.9} />
      </mesh>
      {/* 羽叶 */}
      {[...Array(7)].map((_, i) => {
        const angle = (i / 7) * Math.PI * 2
        const r = 0.025
        const y = 0.095
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, y, Math.sin(angle) * r]}
            rotation={[0, 0, angle + Math.PI / 3]}
          >
            <sphereGeometry args={[0.018, 8, 8]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={emissiveIntensity}
              toneMapped={false}
            />
          </mesh>
        )
      })}
    </group>
  )
}

// ============================================================
//  动物几何体（简化暗示）
// ============================================================

function AnimalModel({
  animalClass,
  color,
  emissiveIntensity,
}: {
  animalClass?: AnimalClass
  color: THREE.Color
  emissiveIntensity: number
}) {
  switch (animalClass) {
    case 'bird':
      return <BirdModel color={color} emissiveIntensity={emissiveIntensity} />
    case 'reptile':
    case 'amphibian':
      return <ReptileModel color={color} emissiveIntensity={emissiveIntensity} />
    case 'mammal':
    case 'fish':
    case 'insect':
    case 'invertebrate':
    default:
      return <MammalModel color={color} emissiveIntensity={emissiveIntensity} />
  }
}

// ---- 哺乳动物：方块身体 + 头 + 尾 ----
function MammalModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  return (
    <group>
      {/* 身体 */}
      <mesh position={[0, 0.025, 0]}>
        <boxGeometry args={[0.028, 0.022, 0.018]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
          roughness={0.75}
        />
      </mesh>
      {/* 头 */}
      <mesh position={[0, 0.038, 0.009]}>
        <boxGeometry args={[0.016, 0.014, 0.014]} />
        <meshStandardMaterial
          color={color.clone().multiplyScalar(1.15)}
          emissive={color}
          emissiveIntensity={emissiveIntensity * 0.8}
          toneMapped={false}
        />
      </mesh>
      {/* 尾巴 */}
      <mesh position={[0, 0.025, -0.017]} rotation={[0.3, 0, 0]}>
        <coneGeometry args={[0.006, 0.02, 6]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity * 0.5}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

// ---- 鸟类：锥形身体 + 翅膀 ----
function BirdModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  return (
    <group>
      {/* 身体 */}
      <mesh position={[0, 0.026, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.01, 0.035, 6]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
        />
      </mesh>
      {/* 左翼 */}
      <mesh position={[-0.02, 0.028, 0]} rotation={[0, 0, -0.3]}>
        <coneGeometry args={[0.004, 0.025, 4]} />
        <meshStandardMaterial
          color={color.clone().multiplyScalar(0.85)}
          emissive={color}
          emissiveIntensity={emissiveIntensity * 0.6}
          toneMapped={false}
        />
      </mesh>
      {/* 右翼 */}
      <mesh position={[0.02, 0.028, 0]} rotation={[0, 0, 0.3]}>
        <coneGeometry args={[0.004, 0.025, 4]} />
        <meshStandardMaterial
          color={color.clone().multiplyScalar(0.85)}
          emissive={color}
          emissiveIntensity={emissiveIntensity * 0.6}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

// ---- 爬行/两栖：长扁身体 ----
function ReptileModel({
  color,
  emissiveIntensity,
}: {
  color: THREE.Color
  emissiveIntensity: number
}) {
  return (
    <group>
      {/* 长身体 */}
      <mesh position={[0, 0.015, 0]}>
        <boxGeometry args={[0.03, 0.012, 0.012]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={emissiveIntensity}
          toneMapped={false}
          roughness={0.65}
        />
      </mesh>
      {/* 头 */}
      <mesh position={[0.016, 0.018, 0]}>
        <boxGeometry args={[0.012, 0.01, 0.01]} />
        <meshStandardMaterial
          color={color.clone().multiplyScalar(1.2)}
          emissive={color}
          emissiveIntensity={emissiveIntensity * 0.8}
          toneMapped={false}
        />
      </mesh>
      {/* 尾 */}
      <mesh position={[-0.018, 0.012, 0]}>
        <boxGeometry args={[0.012, 0.005, 0.006]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

// 兼容旧导出名
export { BroadleafTreeModel, PalmModel }
