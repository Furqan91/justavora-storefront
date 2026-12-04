import { useEffect, useState } from 'react'
import { BannerLink, BannerPicture } from '@/features/banners'
import { Icon } from '@/shared/components/Icon'
import { isVideo } from '@/shared/lib/media'

export interface Slide {
  /** overlay: text is drawn over the picture. image: the picture already holds its text; the whole slide is a link. */
  style: string
  eyebrow: string
  title: string
  subtitle: string
  buttonLabel: string
  link: string
  secondButtonLabel: string
  secondLink: string
  image: string
  mobileImage: string
}

/** Seconds each slide stays before moving to the next one. */
const AUTOPLAY_SECONDS = 6
/** A video slide stays until the video has played once, but never longer than this. */
const MAX_VIDEO_SECONDS = 30

interface HeroSliderProps {
  slides: Slide[]
  /** Used by the admin preview: no automatic sliding, and jump to the slide being edited. */
  still?: boolean
  showSlide?: number | null
}

export function HeroSlider({ slides, still = false, showSlide = null }: HeroSliderProps) {
  const ready = slides.filter((s) => s.image)
  if (ready.length === 0) return null
  return <HeroCarousel slides={ready} still={still} showSlide={showSlide} />
}

function HeroCarousel({ slides, still, showSlide }: { slides: Slide[]; still: boolean; showSlide: number | null }) {
  const [index, setIndex] = useState(showSlide ?? 0)
  const [seen, setSeen] = useState(showSlide)
  if (showSlide !== seen) {
    setSeen(showSlide)
    if (showSlide !== null) setIndex(showSlide)
  }
  const [userPaused, setUserPaused] = useState(false) // pressed the pause button
  const [hovering, setHovering] = useState(false) // pointer or keyboard focus is inside the hero
  // People who asked their device to reduce motion get no automatic sliding.
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // If slides are removed while the page is open, stay on a slide that exists.
  const current = index % slides.length
  const go = (delta: number) => setIndex((current + delta + slides.length) % slides.length)
  const many = slides.length > 1
  const autoplaying = many && !still && !userPaused && !hovering && !reduceMotion
  const hasVideo = slides.some((s) => isVideo(s.image) || isVideo(s.mobileImage))
  const [lengths, setLengths] = useState<Record<number, number>>({})
  const seconds = Math.min(MAX_VIDEO_SECONDS, Math.max(AUTOPLAY_SECONDS, lengths[current] || 0))

  // Restarts whenever the slide changes, so using the arrows gives the new slide its full time.
  useEffect(() => {
    if (!autoplaying) return
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), seconds * 1000)
    return () => window.clearTimeout(timer)
  }, [autoplaying, current, seconds, slides.length])

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      {slides.map((s, i) => {
        const active = i === current
        const overlay = s.style !== 'image'
        const tab = active ? 0 : -1
        const first = s.link && s.buttonLabel ? { to: s.link, label: s.buttonLabel } : null
        const second = s.secondLink && s.secondButtonLabel ? { to: s.secondLink, label: s.secondButtonLabel } : null
        return (
          <div
            key={i}
            className={active ? 'hero-slide active' : 'hero-slide'}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={!active}
          >
            {/* The first slide is the first thing visitors see: load it right away. The others can wait. */}
            <BannerPicture
              banner={{ imageUrl: s.image, mobileImageUrl: s.mobileImage || null }}
              className="hero-img"
              alt={overlay ? '' : s.title}
              eager={i === 0}
              playing={active && !userPaused}
              onDuration={(length) => setLengths((all) => ({ ...all, [i]: length }))}
            />

            {overlay ? (
              <>
                <div className="hero-shade" aria-hidden="true" />
                <div className="hero-content">
                  {s.eyebrow && <p className="hero-eyebrow">{s.eyebrow}</p>}
                  {s.title && <h1 className="hero-title">{s.title}</h1>}
                  {s.subtitle && <p className="hero-sub">{s.subtitle}</p>}
                  {(first || second) && (
                    <div className="hero-actions">
                      {/* With two buttons the first is outlined and the second solid; a single button is solid. */}
                      {first && <BannerLink to={first.to} className={second ? 'hero-btn ghost' : 'hero-btn solid'} tabIndex={tab}>{first.label}</BannerLink>}
                      {second && <BannerLink to={second.to} className="hero-btn solid" tabIndex={tab}>{second.label}</BannerLink>}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <h1 className="visually-hidden">{s.title}</h1>
                {s.link && <BannerLink to={s.link} className="hero-fill-link" aria-label={s.title} tabIndex={tab} />}
              </>
            )}
          </div>
        )
      })}

      {(many || hasVideo) && (
        <div className="hero-controls">
          {!reduceMotion && !still && (
            <button type="button" className="hero-pause" onClick={() => setUserPaused((p) => !p)} aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}>
              <Icon name={userPaused ? 'play' : 'pause'} size={14} />
            </button>
          )}
          {many && (
            <>
              <span className="hero-count" aria-live="polite">{current + 1} / {slides.length}</span>
              <button type="button" className="hero-arrow" onClick={() => go(-1)} aria-label="Previous slide"><Icon name="chevronLeft" size={20} /></button>
              <button type="button" className="hero-arrow" onClick={() => go(1)} aria-label="Next slide"><Icon name="chevronRight" size={20} /></button>
            </>
          )}
        </div>
      )}
    </section>
  )
}
