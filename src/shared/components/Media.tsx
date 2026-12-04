import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { assetUrl } from '@/shared/lib/assetUrl'
import { isVideo } from '@/shared/lib/media'

interface MediaProps {
  src: string | null | undefined
  alt?: string
  className?: string
  style?: CSSProperties
  eager?: boolean
  /**
   * Only matters for videos.
   * loop: plays silently by itself, like a moving picture (banners, collections).
   * player: has play and sound controls (product page).
   * still: shows the first frame (small thumbnails).
   */
  mode?: 'loop' | 'player' | 'still'
  /** Lets a slideshow stop the videos that are not on screen. */
  playing?: boolean
  /** Reports a video's length in seconds. */
  onDuration?: (seconds: number) => void
}

/** A picture or a video, whichever the address points to. */
export function Media({ src, alt = '', className, style, eager = false, mode = 'loop', playing = true, onDuration }: MediaProps) {
  if (isVideo(src)) {
    return <Video key={src} src={assetUrl(src)} alt={alt} className={className} style={style} mode={mode} playing={playing} onDuration={onDuration} />
  }
  return <img className={className} style={style} src={assetUrl(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />
}

type VideoProps = Required<Pick<MediaProps, 'alt' | 'mode' | 'playing'>> & Pick<MediaProps, 'className' | 'style' | 'onDuration'> & { src: string }

function Video({ src, alt, className, style, mode, playing, onDuration }: VideoProps) {
  const ref = useRef<HTMLVideoElement>(null)
  const [visible, setVisible] = useState(false)
  // People who asked their device to reduce motion get no self-starting video.
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const el = ref.current
    if (!el || mode !== 'loop') return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [mode])

  // Banner videos play only while they are on screen, which saves the visitor's data.
  useEffect(() => {
    const el = ref.current
    if (!el || mode !== 'loop') return
    el.muted = true
    if (visible && playing && !reduceMotion) void el.play().catch(() => {})
    else el.pause()
  }, [mode, visible, playing, reduceMotion])

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      // "#t=0.1" makes phones show the first frame instead of an empty box.
      src={mode === 'player' && !reduceMotion ? src : `${src}#t=0.1`}
      muted
      playsInline
      loop={mode !== 'still'}
      controls={mode === 'player'}
      autoPlay={mode === 'player' && !reduceMotion}
      preload="metadata"
      aria-label={alt || undefined}
      aria-hidden={mode !== 'player' && !alt ? true : undefined}
      onLoadedMetadata={(e) => onDuration?.(e.currentTarget.duration)}
    />
  )
}
