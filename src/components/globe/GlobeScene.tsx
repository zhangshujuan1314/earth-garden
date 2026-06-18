import { Suspense, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { EarthGlobe } from './EarthGlobe'
import { Starfield } from './Starfield'
import { PlantMarkers } from './PlantMarkers'
import { ClimateParticles } from './ClimateParticles'
import type { Plant, Season } from '@/types/plant'
import { getSeason } from '@/data/seasons'

interface GlobeSceneProps {
  season: Season
  plants: Plant[]
  selectedId: string | null
  hoverId: string | null
  onSelect: (p: Plant) => void
  onHover: (id: string | null) => void
  autoRotate: boolean
  paused: boolean
  onPointerMissed?: () => void
  /** 地球缩放（0.4 ~ 2） */
  globeScale?: number
  /** 标记大小缩放 */
  markerSize?: number
}

/** 随季节更新场景背景色 */
function SceneBackground({ season }: { season: Season }) {
  const { scene } = useThree()
  useEffect(() => {
    const cfg = getSeason(season)
    scene.background = new THREE.Color(cfg.bgColor)
    scene.fog = new THREE.FogExp2(new THREE.Color(cfg.bgColor), 0.012)
  }, [season, scene])
  return null
}

/** 旋转控制 group（地球 + 标记统一旋转） */
function RotatingGroup({
  children,
  autoRotate,
  paused,
}: {
  children: React.ReactNode
  autoRotate: boolean
  paused: boolean
}) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (ref.current && autoRotate && !paused) {
      ref.current.rotation.y += delta * 0.05
    }
  })
  return <group ref={ref}>{children}</group>
}

/** 加载占位 */
function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[2, 32, 32]} />
      <meshBasicMaterial color="#0a1a2a" wireframe />
    </mesh>
  )
}

export function GlobeScene({
  season,
  plants,
  selectedId,
  hoverId,
  onSelect,
  onHover,
  autoRotate,
  paused,
  onPointerMissed,
  globeScale = 1,
  markerSize = 1,
}: GlobeSceneProps) {
  const cfg = getSeason(season)
  const earthRadius = 2 * globeScale

  return (
    <Canvas
      camera={{ position: [0, 1.2, 6], fov: 45, near: 0.1, far: 200 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
      onPointerMissed={onPointerMissed}
    >
      <SceneBackground season={season} />
      <Suspense fallback={<LoadingFallback />}>
        <Starfield count={2200} radius={70} />
        <RotatingGroup autoRotate={autoRotate} paused={paused}>
          <EarthGlobe
            radius={earthRadius}
            seasonColor={undefined}
            oceanTint={cfg.oceanTint}
            atmosphereColor={cfg.atmosphereColor}
            sunColor={cfg.sunColor}
            autoRotate={false}
            onSurfaceClick={onPointerMissed}
          />
          <PlantMarkers
            species={plants}
            radius={earthRadius}
            selectedId={selectedId}
            hoverId={hoverId}
            onSelect={onSelect}
            onHover={onHover}
            sizeScale={markerSize}
          />
        </RotatingGroup>
        <ClimateParticles season={season} radius={earthRadius} count={550} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        minDistance={earthRadius + 1}
        maxDistance={earthRadius * 6}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        zoomSpeed={0.7}
      />
    </Canvas>
  )
}
