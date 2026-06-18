import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { createEarthTexture, createCloudTexture, createEarthBumpTexture } from '@/lib/earthTexture'

interface EarthGlobeProps {
  radius?: number
  seasonColor?: string
  oceanTint?: string
  atmosphereColor?: string
  sunColor?: string
  autoRotate?: boolean
  onSurfaceClick?: () => void
}

/** 大气辉光 Shader（Fresnel 边缘发光） */
const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const atmosphereFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
    gl_FragColor = vec4(uColor, 1.0) * intensity * uIntensity;
  }
`

/** 真实 NASA Blue Marble 贴图 CDN（jsdelivr 国内更稳，unpkg 备用） */
const TEX_URLS = {
  earth: [
    'https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-blue-marble.jpg',
    'https://unpkg.com/three-globe@2.31.0/example/img/earth-blue-marble.jpg',
  ],
  bump: [
    'https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-topology.png',
    'https://unpkg.com/three-globe@2.31.0/example/img/earth-topology.png',
  ],
  spec: [
    'https://cdn.jsdelivr.net/npm/three-globe@2.31.0/example/img/earth-water.png',
    'https://unpkg.com/three-globe@2.31.0/example/img/earth-water.png',
  ],
}

/** 依次尝试多个 URL，第一个成功即返回 */
function loadWithFallback(loader: THREE.TextureLoader, urls: string[]): Promise<THREE.Texture | null> {
  return new Promise((resolve) => {
    const tryNext = (i: number) => {
      if (i >= urls.length) return resolve(null)
      loader.load(
        urls[i],
        (tex) => resolve(tex),
        undefined,
        () => tryNext(i + 1),
      )
    }
    tryNext(0)
  })
}

/** 地球主体 + 大气 + 云层 */
export function EarthGlobe({
  radius = 2,
  seasonColor,
  oceanTint,
  atmosphereColor = '#4dd0e1',
  sunColor = '#fff7ed',
  autoRotate = true,
  onSurfaceClick,
}: EarthGlobeProps) {
  const earthRef = useRef<THREE.Mesh>(null)
  const cloudRef = useRef<THREE.Mesh>(null)
  const atmoRef = useRef<THREE.Mesh>(null)

  // 1. 程序化 fallback 纹理（立即可见，避免黑屏）
  const fallbackEarth = useMemo(
    () => createEarthTexture({ seasonColor, oceanTint }),
    [seasonColor, oceanTint],
  )
  const fallbackBump = useMemo(() => createEarthBumpTexture(), [])
  const cloudTex = useMemo(() => createCloudTexture(), [])

  // 2. 异步加载真实 NASA 贴图，加载完替换
  const [realTex, setRealTex] = useState<{
    earth: THREE.Texture | null
    bump: THREE.Texture | null
    spec: THREE.Texture | null
  }>({ earth: null, bump: null, spec: null })

  useEffect(() => {
    const loader = new THREE.TextureLoader()
    loader.setCrossOrigin('anonymous')
    let cancelled = false

    const load = (urls: string[]) => loadWithFallback(loader, urls)

    Promise.all([load(TEX_URLS.earth), load(TEX_URLS.bump), load(TEX_URLS.spec)]).then(
      ([earth, bump, spec]) => {
        if (cancelled) return
        if (earth) {
          earth.colorSpace = THREE.SRGBColorSpace
          earth.anisotropy = 8
        }
        if (bump) bump.anisotropy = 4
        if (spec) spec.anisotropy = 4
        setRealTex({ earth, bump, spec })
      },
    )
    return () => {
      cancelled = true
    }
  }, [])

  const atmoUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(atmosphereColor) },
      uIntensity: { value: 1.6 },
    }),
    [atmosphereColor],
  )

  useFrame((_, delta) => {
    if (earthRef.current && autoRotate) {
      earthRef.current.rotation.y += delta * 0.05
    }
    if (cloudRef.current) {
      cloudRef.current.rotation.y += delta * 0.07
      cloudRef.current.rotation.x += delta * 0.005
    }
  })

  // 选用真实贴图（若有），否则 fallback
  const earthMap = realTex.earth ?? fallbackEarth
  const bumpMap = realTex.bump ?? fallbackBump
  const specMap = realTex.spec

  return (
    <group>
      {/* 主地球 */}
      <mesh ref={earthRef} onClick={onSurfaceClick}>
        <sphereGeometry args={[radius, 96, 96]} />
        <meshStandardMaterial
          map={earthMap}
          bumpMap={bumpMap}
          bumpScale={0.05}
          roughnessMap={specMap ?? undefined}
          roughness={specMap ? 1.0 : 0.85}
          metalness={0.05}
          emissive={new THREE.Color('#ffffff')}
          emissiveMap={earthMap}
          emissiveIntensity={0.55}
        />
      </mesh>

      {/* 云层 */}
      <mesh ref={cloudRef} scale={1.012}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshStandardMaterial
          map={cloudTex}
          transparent
          opacity={0.42}
          depthWrite={false}
        />
      </mesh>

      {/* 大气辉光（内层） */}
      <mesh scale={1.04}>
        <sphereGeometry args={[radius, 64, 64]} />
        <shaderMaterial
          vertexShader={atmosphereVertex}
          fragmentShader={atmosphereFragment}
          uniforms={atmoUniforms}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* 大气辉光（外层柔光） */}
      <mesh ref={atmoRef} scale={1.16}>
        <sphereGeometry args={[radius, 32, 32]} />
        <shaderMaterial
          vertexShader={atmosphereVertex}
          fragmentShader={atmosphereFragment}
          uniforms={{
            uColor: { value: new THREE.Color(atmosphereColor) },
            uIntensity: { value: 0.7 },
          }}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* 全方位光照——确保地球任何一面都明亮，无黑夜面 */}
      <ambientLight intensity={1.1} color="#ffffff" />
      <hemisphereLight args={['#ffffff', '#a8c5e8', 0.9]} />
      {/* 四方向均匀点光，消除单向光造成的明暗对比 */}
      <directionalLight position={[6, 3, 6]} intensity={0.6} color={sunColor} />
      <directionalLight position={[-6, 3, -6]} intensity={0.6} color="#ffffff" />
      <directionalLight position={[0, -5, 0]} intensity={0.4} color="#d8e6ff" />
      <directionalLight position={[0, 5, 0]} intensity={0.4} color="#fff5e0" />
    </group>
  )
}
