import { useEffect, useState, useRef } from 'react'

interface SpeciesImageState {
  url: string | null
  loading: boolean
  error: boolean
}

// ============================================================
//  图片策略 v4 —— 极简可靠版
//
//  实测结果（国内服务器）：
//    ✅ loremflickr.com —— 302 重定向到真实 Flickr 图片，可用
//    ✅ picsum.photos —— 302 重定向到 CDN 图片，可用（但是随机图）
//    ❌ Wikipedia API —— 国内 timeout，完全不可用
//
//  策略：
//    1. 直接构造 loremflickr URL（按物种关键词），不预验证
//    2. 让 <img> 标签自己加载（浏览器原生处理 302 重定向）
//    3. onError → 尝试下一个关键词 URL
//    4. 全部失败 → 显示降级 UI（彩色渐变 + emoji + 物种名）
//
//  关键改进：不再用 Image() 预验证（太慢且不可靠），
//           而是直接给 <img> 标签 src，让它自然加载。
// ============================================================

/** 模块级缓存 */
const cache = new Map<string, SpeciesImageState>()
/** 正在进行的请求去重 */
const pending = new Map<string, Promise<SpeciesImageState>>()

// ============================================================
//  关键词提取
// ============================================================

function strHash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

/**
 * 从 wikiTitle / scientificName 提取搜索关键词列表
 * 返回多个候选，按优先级排序
 *
 * 示例：
 *   "Siberian_tiger" → ["siberiantiger", "tiger", "siberian"]
 *   "Prunus_mume" → ["prunusmume", "mume", "prunus", "plum", "blossom"]
 */
function extractKeywords(wikiTitle: string, scientificName?: string): string[] {
  const keywords: string[] = []
  const parts = wikiTitle.replace(/_/g, ' ').split(' ').filter(Boolean)

  // 整个标题连写（loremflickr 对复合词效果更好）
  if (parts.length >= 2) {
    keywords.push(parts.join('').toLowerCase())
  }
  // 最后一个词（最具体，如 tiger, panda, rose）
  if (parts.length > 0) {
    keywords.push(parts[parts.length - 1].toLowerCase())
  }
  // 前缀词
  if (parts.length >= 2) {
    keywords.push(parts[0].toLowerCase())
  }
  // scientificName 属名
  if (scientificName) {
    const sciParts = scientificName.split(/\s+/).filter(Boolean)
    if (sciParts.length >= 1) keywords.push(sciParts[0].toLowerCase())
    if (sciParts.length >= 2) keywords.push(sciParts[1].toLowerCase())
  }

  // 物种关键词映射（补充更好的搜索词）
  const commonMap: Record<string, string[]> = {
    tiger: ['bigcat', 'wildcat', 'feline'],
    panda: ['bear', 'bamboo', 'asiabear'],
    lion: ['bigcat', 'wildcat', 'feline'],
    elephant: ['mammal', 'safari'],
    giraffe: ['safari', 'africanwildlife'],
    zebra: ['safari', 'horse'],
    eagle: ['birdofprey', 'raptor'],
    penguin: ['antarctic', 'seabird'],
    polar: ['arctic', 'bear', 'ice'],
    whale: ['marinemammal', 'ocean'],
    shark: ['fish', 'ocean'],
    rose: ['redflower', 'gardenflower'],
    cherry: ['pinkflower', 'blossom'],
    lotus: ['waterlily', 'aquaticplant'],
    cactus: ['desertplant', 'succulent'],
    bamboo: ['greenplant', 'grass'],
    maple: ['autumntree', 'redleaf'],
    pine: ['evergreen', 'conifer'],
    oak: ['largetree', 'forest'],
    orchid: ['exoticflower', 'tropicalflower'],
    sunflower: ['yellowflower', 'summerbloom'],
    tulip: ['springgarden', 'colorfulflower'],
    lavender: ['purpleflower', 'herb'],
    sakura: ['cherryblossom', 'pinkspring'],
    plum: ['whiteflower', 'springfruit'],
    mume: ['plumblossom', 'winterflower'],
    ginkgo: ['goldenleaf', 'autumntree'],
    banyan: ['tropicaltree', 'large tree'],
    baobab: ['africantree', 'fattree'],
    sequoia: ['gianttree', 'redwood'],
    kangaroo: ['australian', 'marsupial'],
    koala: ['australian', 'eucalyptus'],
    crocodile: ['reptile', 'predator'],
    cobra: ['snake', 'reptile'],
    gorilla: ['ape', 'primate'],
    chimpanzee: ['ape', 'primate'],
    orangutan: ['ape', 'rainforest'],
    leopard: ['bigcat', 'spottedcat'],
    cheetah: ['bigcat', 'fastcat'],
    wolf: ['canine', 'wilddog'],
    fox: ['canine', 'redcanine'],
    bear: ['mammal', 'omnivore'],
    deer: ['antler', 'forestanimal'],
    owl: ['nightbird', 'raptor'],
    flamingo: ['pinkbird', 'wadingbird'],
    parrot: ['tropicalbird', 'colorfulbird'],
    toucan: ['tropicalbird', 'colorfulbeak'],
    peacock: ['colorfulbird', 'fantail'],
    swan: ['whitebird', 'waterfowl'],
    crane: ['elegantbird', 'wadingbird'],
    salmon: ['fish', 'riverfish'],
    turtle: ['reptile', 'seacreature'],
    butterfly: ['insect', 'colorfulwing'],
    dolphin: ['marinemammal', 'ocean'],
    camel: ['desertmammal', 'hump'],
    sloth: ['slowmammal', 'tropical'],
    hippo: ['bigmammal', 'river'],
    rhino: ['bigmammal', 'safari'],
  }
  for (const kw of [...keywords]) {
    const lower = kw.toLowerCase()
    if (commonMap[lower]) {
      keywords.push(...commonMap[lower])
    }
    for (const key of Object.keys(commonMap)) {
      if (lower.indexOf(key) >= 0 || key.indexOf(lower) >= 0) {
        keywords.push(...commonMap[key])
      }
    }
  }

  // 去重 + 过滤
  const seen = new Set<string>()
  return keywords.filter((k) => {
    const kl = k.toLowerCase().trim()
    if (kl.length < 2 || seen.has(kl)) return false
    if (/^(the|a|an|of|and|or|in|to|for|with|by|from)$/.test(kl)) return false
    seen.add(kl)
    return true
  })
}

/**
 * 生成一组候选 loremflickr URL（按关键词优先级）
 * 第一个能加载的就用
 */
function generateCandidateUrls(wikiTitle: string, scientificName?: string): string[] {
  const keywords = extractKeywords(wikiTitle, scientificName)
  const urls: string[] = []
  for (let i = 0; i < Math.min(keywords.length, 6); i++) {
    const kw = keywords[i].replace(/[^a-z0-9]/gi, '').toLowerCase()
    if (kw.length < 2) continue
    const lock = strHash(wikiTitle + kw) % 100000
    urls.push(`https://loremflickr.com/400/300/${kw}?lock=${lock}`)
  }
  return urls
}

// ============================================================
//  核心加载逻辑：用 Image() 预加载，成功才返回
// ============================================================

/**
 * 用 Image 对象加载图片，返回是否成功
 * 超时设为 8 秒（loremflickr 重定向链可能需要几秒）
 */
function preloadImage(url: string, timeoutMs = 8000): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof Image === 'undefined') {
      // SSR 环境，直接认为成功
      resolve(true)
      return
    }
    const img = new Image()
    let done = false
    const finish = (ok: boolean) => {
      if (!done) {
        done = true
        clearTimeout(timer)
        resolve(ok)
      }
    }
    const timer = setTimeout(() => finish(false), timeoutMs)
    img.onload = () => finish(true)
    img.onerror = () => finish(false)
    img.src = url
  })
}

async function fetchSpeciesImageInner(
  wikiTitle: string,
  scientificName?: string,
): Promise<SpeciesImageState> {
  if (cache.has(wikiTitle)) return cache.get(wikiTitle)!

  const candidates = generateCandidateUrls(wikiTitle, scientificName)

  // 依次尝试每个候选 URL（并发 2 个加速）
  for (let i = 0; i < candidates.length; i++) {
    const url = candidates[i]
    const ok = await preloadImage(url)
    if (ok) {
      const state: SpeciesImageState = { url, loading: false, error: false }
      cache.set(wikiTitle, state)
      return state
    }
  }

  // 全部失败 → 空状态（组件显示降级 UI）
  const state: SpeciesImageState = { url: null, loading: false, error: true }
  cache.set(wikiTitle, state)
  return state
}

// ============================================================
//  React Hook
// ============================================================

export function useSpeciesImage(wikiTitle: string, scientificName?: string): SpeciesImageState {
  const [state, setState] = useState<SpeciesImageState>(() => {
    const c = cache.get(wikiTitle)
    if (c) return c
    if (pending.has(wikiTitle)) return { url: null, loading: true, error: false }
    return { url: null, loading: true, error: false }
  })

  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    if (cache.has(wikiTitle)) {
      setState(cache.get(wikiTitle)!)
      return
    }
    let p = pending.get(wikiTitle)
    if (!p) {
      p = fetchSpeciesImageInner(wikiTitle, scientificName)
      pending.set(wikiTitle, p)
    }
    p.then((s) => { if (mountedRef.current) setState(s) })
    return () => { mountedRef.current = false }
  }, [wikiTitle, scientificName])

  return state
}
