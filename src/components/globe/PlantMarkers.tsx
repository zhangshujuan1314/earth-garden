import { useMemo, useRef, useState, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Html } from '@react-three/drei'
import type { Species } from '@/types/plant'
import { latLngToVector3 } from '@/lib/geo'
import { PlantModel3D } from './PlantModel3D'
import { useSpeciesImage } from '@/hooks/useSpeciesImage'

interface SpeciesMarkersProps {
  species: Species[]
  radius?: number
  selectedId?: string | null
  hoverId?: string | null
  onSelect?: (s: Species) => void
  onHover?: (id: string | null) => void
  /** 全局大小缩放 */
  sizeScale?: number
}

// ============================================================
//  Hover 预览卡片（hover 时显示物种照片）
// ============================================================

function HoverPreview({ species }: { species: Species }) {
  const { url, loading } = useSpeciesImage(species.wikiTitle, species.scientificName)
  const isAnimal = species.type === 'animal'
  const [imgError, setImgError] = useState(false)
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    if (!loading) { setTimedOut(false); return }
    const t = setTimeout(() => setTimedOut(true), 5000)
    return () => clearTimeout(t)
  }, [loading])

  let imageContent: React.ReactNode
  if (url && !imgError) {
    imageContent = (
      <img
        src={url}
        alt={species.name}
        className="h-full w-full object-cover"
        onError={() => setImgError(true)}
      />
    )
  } else if (loading && !timedOut) {
    imageContent = (
      <div className="flex h-full flex-col items-center justify-center gap-1">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
      </div>
    )
  } else {
    imageContent = (
      <div className="flex h-full flex-col items-center justify-center gap-1" style={{ background: `linear-gradient(135deg, ${species.color}22, ${species.color}08)` }}>
        <span className="text-2xl">{isAnimal ? '🐾' : '🌿'}</span>
        <span className="text-[9px] text-white/30">{species.name}</span>
      </div>
    )
  }

  return (
    <Html distanceFactor={5} position={[0, 0.28, 0]} center zIndexRange={[100, 0]}>
      <div
        style={{ pointerEvents: 'none', transform: 'translate3d(0,-100%,0)' }}
        className="w-36 overflow-hidden rounded-xl border border-white/20 bg-slate-950/90 shadow-2xl backdrop-blur-xl"
      >
        <div className="relative h-20 w-full bg-slate-800/60">
          {imageContent}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
        </div>
        <div className="px-1.5 py-1">
          <div className="flex items-center gap-1">
            <span className="text-[10px]">{isAnimal ? '🐾' : '🌿'}</span>
            <span className="truncate text-[11px] font-bold text-white">{species.name}</span>
          </div>
          <div className="mt-0.5 flex items-center justify-between text-[9px] text-white/50">
            <span className="truncate max-w-[80px]">{species.region}</span>
            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: species.color }} />
          </div>
        </div>
      </div>
    </Html>
  )
}

// ============================================================
//  单个物种标记 —— 视频中的3D植物模型 + 光晕 + 脉冲环
// ============================================================

function SpeciesMarker({
  species,
  position,
  selected,
  hovered,
  onSelect,
  onHover,
}: {
  species: Species
  position: THREE.Vector3
  selected: boolean
  hovered: boolean
  onSelect: (s: Species) => void
  onHover: (id: string | null) => void
}) {
  const haloRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const [t] = useState(() => Math.random() * Math.PI * 2)

  useFrame((state) => {
    const time = state.clock.elapsedTime + t

    // 外层光晕呼吸动画
    if (haloRef.current) {
      const baseScale = selected ? 2.2 : hovered ? 1.8 : 1.25
      const breath = Math.sin(time * 2) * 0.12
      haloRef.current.scale.setScalar(baseScale + breath)
      const mat = haloRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = (selected ? 0.40 : hovered ? 0.26 : 0.14) + Math.sin(time * 2) * 0.05
    }

    // 选中脉冲环旋转
    if (ringRef.current && selected) {
      ringRef.current.rotation.z = time * 0.8
      ringRef.current.scale.setScalar(1.35 + Math.sin(time * 3) * 0.18)
    }
  })

  // 让标记朝向球面外侧（从地心向外）
  const quaternion = useMemo(() => {
    const dir = position.clone().normalize()
    return new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)
  }, [position])

  return (
    <group position={position} quaternion={quaternion}>
      {/* ===== 核心：3D 植物模型 ===== */}
      <group
        onPointerOver={(e) => { e.stopPropagation(); onHover!(species.id); document.body.style.cursor = 'pointer' }}
        onPointerOut={(e) => { e.stopPropagation(); onHover!(null); document.body.style.cursor = 'auto' }}
        onClick={(e) => { e.stopPropagation(); onSelect!(species) }}
      >
        <PlantModel3D
          type={species.type}
          animalClass={species.animalClass}
          color={species.color}
          scale={0.55}   /* 缩小基础尺寸，300+标记性能可控 */
          selected={selected}
        />
      </group>

      {/* ===== 底部光晕（柔和发光）===== */}
      <mesh ref={haloRef} scale={1.25}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial
          color={species.color}
          transparent
          opacity={0.16}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      {/* ===== 选中时的脉冲扩散环 ===== */}
      {selected && (
        <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.065, 0.10, 28]} />
          <meshBasicMaterial
            color={species.color}
            transparent
            opacity={0.50}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* ===== hover 时显示图片预览卡片 ===== */}
      {hovered && <HoverPreview species={species} />}
    </group>
  )
}

// ============================================================
//  物种标记群
// ============================================================

export function SpeciesMarkers({
  species,
  radius = 2,
  selectedId,
  hoverId,
  onSelect,
  onHover,
  sizeScale = 1,
}: SpeciesMarkersProps) {
  const positions = useMemo(
    () => species.map((s) => latLngToVector3(s.lat, s.lng, radius * 1.008)),
    [species, radius],
  )

  return (
    <group scale={sizeScale}>
      {species.map((s, i) => (
        <SpeciesMarker
          key={s.id}
          species={s}
          position={positions[i]}
          selected={selectedId === s.id}
          hovered={hoverId === s.id}
          onSelect={onSelect!}
          onHover={onHover!}
        />
      ))}
    </group>
  )
}

export const PlantMarkers = SpeciesMarkers
