import { useState, useEffect, useRef } from 'react'
import { useSpeciesImage } from '@/hooks/useSpeciesImage'
import { cn } from '@/lib/utils'
import { ImageOff, Loader2 } from 'lucide-react'

interface SpeciesImageProps {
  wikiTitle: string
  alt: string
  color: string
  className?: string
  scientificName?: string
}

/**
 * 物种图片展示组件（右侧面板大图）
 *
 * 图片策略：loremflickr 关键词搜图 + Wikipedia 增强 + 降级 UI
 */
export function SpeciesImage({ wikiTitle, alt, color, className, scientificName }: SpeciesImageProps) {
  const { url, loading } = useSpeciesImage(wikiTitle, scientificName)
  const [imgError, setImgError] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // 超过 4s 还在 loading → 显示降级 UI
  useEffect(() => {
    if (!loading) { setTimedOut(false); if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; } return }
    timerRef.current = setTimeout(() => setTimedOut(true), 4000)
    return () => { if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; } }
  }, [loading])

  const initial = alt.charAt(0)

  // 有图且没出错 → 直接显示
  if (url && !imgError && !timedOut) {
    return (
      <div className={cn('relative overflow-hidden', className)}>
        <img
          src={url}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-1.5 left-2 rounded bg-black/30 px-1.5 py-0.5 text-[9px] text-white/50 backdrop-blur-sm">
          图片来源
        </div>
      </div>
    )
  }

  // 加载中（短暂状态）
  if (loading && !timedOut) {
    return (
      <div className={cn('flex flex-col items-center justify-center gap-2 bg-slate-800/60', className)}>
        <Loader2 className="h-6 w-6 animate-spin text-white/40" />
        <span className="text-xs text-white/35">正在加载图片...</span>
      </div>
    )
  }

  // 失败/超时 → 首字母色块降级
  return (
    <div
      className={cn('relative flex flex-col items-center justify-center overflow-hidden', className)}
      style={{ background: `linear-gradient(135deg, ${color}22, ${color}08)` }}
    >
      <span
        className="text-7xl font-black"
        style={{ color: `${color}77`, textShadow: `0 0 24px ${color}33` }}
      >
        {initial}
      </span>
      <span className="mt-1 text-xs text-white/30">{alt}</span>
      <div className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded bg-black/40 px-1.5 py-0.5 text-[9px] text-white/40">
        <ImageOff className="h-2.5 w-2.5" />
        暂无图片
      </div>
    </div>
  )
}
