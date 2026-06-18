import * as THREE from 'three'

/**
 * 简化但可识别的世界大陆轮廓（经度,纬度）
 * 用于在 Canvas 上绘制 equirectangular 地球贴图
 */
type LngLat = [number, number]

const AFRICA: LngLat[] = [
  [-17, 21], [-16, 13], [-13, 5], [-10, 5], [-3, 6], [3, 6], [9, 4], [9, 2],
  [12, -1], [13, -5], [12, -10], [14, -22], [19, -34], [25, -34], [32, -29],
  [36, -22], [40, -16], [41, -5], [44, 11], [51, 11], [43, 11], [38, 14],
  [36, 16], [33, 22], [34, 31], [37, 35], [33, 31], [32, 31], [30, 31],
  [25, 32], [20, 32], [10, 35], [0, 36], [-9, 32], [-13, 28], [-17, 21],
]

const EURASIA: LngLat[] = [
  [-10, 36], [-9, 43], [-5, 44], [0, 44], [-2, 49], [-5, 50], [-2, 51],
  [2, 51], [5, 53], [8, 54], [12, 54], [10, 58], [14, 68], [20, 70],
  [28, 71], [40, 70], [55, 73], [70, 74], [90, 76], [110, 74], [130, 72],
  [145, 72], [160, 69], [175, 67], [180, 66], [175, 62], [160, 60], [150, 60],
  [142, 55], [140, 50], [142, 45], [135, 42], [130, 38], [122, 36], [120, 32],
  [118, 24], [110, 20], [108, 15], [105, 10], [104, 1], [100, 2], [97, 16],
  [90, 22], [82, 22], [76, 20], [72, 18], [68, 22], [65, 25], [60, 25],
  [56, 27], [50, 30], [46, 33], [40, 37], [36, 36], [30, 37], [28, 41],
  [26, 40], [23, 40], [18, 42], [12, 46], [10, 44], [3, 43], [-2, 36],
  [-6, 36], [-10, 36],
]

const NORTH_AMERICA: LngLat[] = [
  [-168, 66], [-160, 70], [-150, 70], [-140, 70], [-130, 70], [-125, 70],
  [-110, 73], [-95, 74], [-85, 73], [-75, 75], [-65, 72], [-60, 66],
  [-55, 52], [-60, 47], [-66, 44], [-70, 42], [-75, 38], [-78, 33],
  [-80, 26], [-82, 25], [-83, 29], [-80, 32], [-75, 35], [-70, 37],
  [-65, 44], [-60, 46], [-65, 48], [-60, 50], [-62, 52], [-70, 55],
  [-75, 58], [-80, 62], [-90, 66], [-100, 68], [-115, 66], [-125, 62],
  [-130, 58], [-135, 58], [-140, 60], [-150, 60], [-160, 60], [-168, 66],
]

const SOUTH_AMERICA: LngLat[] = [
  [-80, 12], [-75, 12], [-72, 12], [-65, 10], [-60, 8], [-55, 5], [-50, 0],
  [-45, -2], [-40, -8], [-37, -12], [-38, -18], [-43, -23], [-48, -28],
  [-58, -35], [-65, -42], [-68, -52], [-72, -55], [-74, -50], [-73, -40],
  [-72, -30], [-71, -20], [-75, -12], [-78, -8], [-80, -3], [-81, 2],
  [-78, 6], [-80, 9], [-80, 12],
]

const AUSTRALIA: LngLat[] = [
  [113, -22], [115, -20], [122, -17], [130, -12], [136, -12], [140, -17],
  [143, -13], [145, -15], [148, -20], [152, -25], [153, -28], [150, -35],
  [146, -39], [140, -38], [135, -35], [130, -32], [125, -33], [120, -35],
  [115, -34], [113, -29], [113, -22],
]

const GREENLAND: LngLat[] = [
  [-55, 60], [-45, 60], [-30, 60], [-22, 65], [-20, 70], [-25, 76],
  [-35, 82], [-50, 83], [-60, 80], [-58, 73], [-52, 67], [-55, 60],
]

const ANTARCTICA: LngLat[] = [
  [-180, -75], [-150, -78], [-120, -75], [-90, -73], [-60, -75], [-30, -73],
  [0, -70], [30, -70], [60, -67], [90, -67], [120, -67], [150, -70],
  [180, -75], [180, -90], [-180, -90], [-180, -75],
]

const MADAGASCAR: LngLat[] = [
  [43, -12], [50, -15], [50, -22], [47, -25], [44, -22], [43, -18], [43, -12],
]

const JAPAN: LngLat[] = [
  [130, 33], [135, 34], [140, 36], [142, 39], [145, 43], [141, 45],
  [137, 38], [134, 35], [130, 33],
]

const BRITISH_ISLES: LngLat[] = [
  [-10, 52], [-8, 55], [-3, 58], [0, 56], [2, 53], [1, 51], [-5, 50],
  [-8, 50], [-10, 52],
]

const NEW_ZEALAND: LngLat[] = [
  [172, -34], [176, -38], [178, -41], [175, -43], [170, -45], [167, -47],
  [166, -41], [170, -37], [172, -34],
]

const INDONESIA: LngLat[] = [
  [95, 5], [100, 2], [105, 0], [112, -3], [120, -5], [130, -8], [140, -8],
  [140, -3], [130, 0], [120, 3], [110, 3], [100, 4], [95, 5],
]

const CONTINENTS: LngLat[][] = [
  AFRICA, EURASIA, NORTH_AMERICA, SOUTH_AMERICA, AUSTRALIA, GREENLAND,
  ANTARCTICA, MADAGASCAR, JAPAN, BRITISH_ISLES, NEW_ZEALAND, INDONESIA,
]

function lngLatToPixel(lng: number, lat: number, w: number, h: number): [number, number] {
  return [((lng + 180) / 360) * w, ((90 - lat) / 180) * h]
}

/**
 * 生成程序化地球纹理（昼夜 + 法线感）
 * 完全离线，无需外部贴图
 */
export function createEarthTexture(opts: {
  seasonColor?: string
  oceanTint?: string
} = {}): THREE.CanvasTexture {
  const W = 2048
  const H = 1024
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!

  const ocean = opts.oceanTint ?? '#0a2a4a'
  const oceanColor = ocean

  // 1. 海洋渐变背景（赤道偏亮，两极偏暗）
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, H)
  oceanGrad.addColorStop(0, '#04101f')
  oceanGrad.addColorStop(0.25, '#072033')
  oceanGrad.addColorStop(0.5, oceanColor)
  oceanGrad.addColorStop(0.75, '#072033')
  oceanGrad.addColorStop(1, '#04101f')
  ctx.fillStyle = oceanGrad
  ctx.fillRect(0, 0, W, H)

  // 2. 海洋噪点纹理（模拟洋流/海面）
  const oceanNoise = ctx.createImageData(W, H)
  for (let i = 0; i < oceanNoise.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 18
    oceanNoise.data[i] = n
    oceanNoise.data[i + 1] = n
    oceanNoise.data[i + 2] = n
    oceanNoise.data[i + 3] = 30
  }
  ctx.putImageData(oceanNoise, 0, 0)

  // 3. 绘制大陆
  const landBase = opts.seasonColor ?? '#1a5d2e'
  ctx.save()
  for (const continent of CONTINENTS) {
    ctx.beginPath()
    continent.forEach(([lng, lat], i) => {
      const [x, y] = lngLatToPixel(lng, lat, W, H)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.closePath()
    // 大陆径向渐变（中心亮边缘暗）
    ctx.fillStyle = landBase
    ctx.fill()
  }
  ctx.restore()

  // 4. 大陆纹理：按纬度叠加色带（赤道浓绿、温带黄绿、寒带灰白）
  ctx.globalCompositeOperation = 'source-atop'
  const latBands: Array<[number, number, string]> = [
    [0, 0.44, '#0d4d1a'], // 赤道雨林深绿
    [0.44, 0.5, '#166534'], // 热带
    [0.5, 0.62, '#3a7d2c'], // 亚热带
    [0.62, 0.72, '#5a8a3a'], // 温带
    [0.72, 0.82, '#7a8a5a'], // 寒温带
    [0.82, 0.9, '#9aa09a'], // 亚寒带
    [0.9, 1.0, '#d4dce4'], // 极地
  ]
  for (const [y0, y1, color] of latBands) {
    const grad = ctx.createLinearGradient(0, y0 * H, 0, y1 * H)
    grad.addColorStop(0, color + 'cc')
    grad.addColorStop(1, color + 'cc')
    ctx.fillStyle = grad
    ctx.fillRect(0, y0 * H, W, (y1 - y0) * H)
  }
  // 南半球镜像（y > 0.5 的部分反转纬度色带）
  for (const [y0, y1, color] of latBands) {
    const sy0 = 1 - y1
    const sy1 = 1 - y0
    const grad = ctx.createLinearGradient(0, sy0 * H, 0, sy1 * H)
    grad.addColorStop(0, color + 'cc')
    grad.addColorStop(1, color + 'cc')
    ctx.fillStyle = grad
    ctx.fillRect(0, sy0 * H, W, (sy1 - sy0) * H)
  }
  ctx.globalCompositeOperation = 'source-over'

  // 5. 大陆边缘噪点（模拟海岸/地形）
  ctx.globalCompositeOperation = 'source-atop'
  const landNoise = ctx.createImageData(W, H)
  for (let i = 0; i < landNoise.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 25
    landNoise.data[i] = n
    landNoise.data[i + 1] = n
    landNoise.data[i + 2] = n
    landNoise.data[i + 3] = 60
  }
  ctx.putImageData(landNoise, 0, 0)
  ctx.globalCompositeOperation = 'source-over'

  // 6. 经纬网格淡线（科技感）
  ctx.strokeStyle = 'rgba(120, 200, 255, 0.06)'
  ctx.lineWidth = 1
  for (let lng = -180; lng <= 180; lng += 30) {
    const [x] = lngLatToPixel(lng, 0, W, H)
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, H)
    ctx.stroke()
  }
  for (let lat = -60; lat <= 60; lat += 30) {
    const [, y] = lngLatToPixel(0, lat, W, H)
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(W, y)
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  tex.needsUpdate = true
  return tex
}

/** 生成地球凹凸贴图（地形高低），用于表面细节 */
export function createEarthBumpTexture(): THREE.CanvasTexture {
  const W = 1024
  const H = 512
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#808080'
  ctx.fillRect(0, 0, W, H)
  for (const continent of CONTINENTS) {
    ctx.beginPath()
    continent.forEach(([lng, lat], i) => {
      const [x, y] = lngLatToPixel(lng, lat, W, H)
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    })
    ctx.closePath()
    ctx.fillStyle = '#c0c0c0'
    ctx.fill()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

/** 生成云层贴图（半透明） */
export function createCloudTexture(): THREE.CanvasTexture {
  const W = 1024
  const H = 512
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  ctx.clearRect(0, 0, W, H)
  // 随机云团
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * W
    const y = Math.random() * H
    const r = 20 + Math.random() * 80
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
    const alpha = 0.15 + Math.random() * 0.35
    grad.addColorStop(0, `rgba(255,255,255,${alpha})`)
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}
