import { useEffect, useState } from 'react'
import { BannerLink, BannerPicture, useBanners, type Banner } from '@/features/banners'
import { Icon } from '@/shared/components/Icon'

// The slides come from the admin (Banners, "Home page: main slider"). Add, change, reorder or switch them off there.

/** Seconds each slide stays before moving to the next one. */
const AUTOPLAY_SECONDS = 6

export function HeroSlider() {
  const { data: banners, isLoading } = useBanners('home-hero')

  // Keep the space reserved while the banners load, so the page does not jump.
  if (isLoading) {
    return (
      <div className="container">
        <div className="hero-slider skeleton" aria-hidden="true" />
      </div>
    )
  }
  const slides = (banners ?? []).filter((b) => b.imageUrl)
  if (slides.length === 0) return null

  return <HeroCarousel slides={slides} />
}

function HeroCarousel({ slides }: { slides: Banner[] }) {
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false) // pressed the pause button
  const [hovering, setHovering] = useState(false) // pointer or keyboard focus is inside the hero
  // People who asked their device to reduce motion get no automatic sliding.
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // If banners are removed in the admin while the page is open, stay on a slide that exists.
  const current = index % slides.length
  const go = (delta: number) => setIndex((current + delta + slides.length) % slides.length)
  const many = slides.length > 1
  const autoplaying = many && !userPaused && !hovering && !reduceMotion

  // Restarts whenever the slide changes, so using the arrows gives the new slide its full time.
  useEffect(() => {
    if (!autoplaying) return
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), AUTOPLAY_SECONDS * 1000)
    return () => window.clearTimeout(timer)
  }, [autoplaying, current, slides.length])

  return (
    <div className="container">
      <section
        className="hero-slider"
        aria-roledescription="carousel"
        aria-label="Featured collections"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocus={() => setHovering(true)}
        onBlur={() => setHovering(false)}
      >
        {slides.map((s, i) => {
          const active = i === current
          const overlay = s.style === 'overlay'
          return (
            <div
              key={s.id}
              className={active ? 'hero-slide active' : 'hero-slide'}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
            >
              {/* The first slide is the first thing visitors see: load it right away. The others can wait. */}
              <BannerPicture banner={s} className="hero-img" alt={overlay ? '' : s.title} eager={i === 0} />

              {overlay ? (
                <>
                  <div className="hero-shade" aria-hidden="true" />
                  <div className="hero-copy-2">
                    <h1 className="display">{s.title}</h1>
                    {s.subtitle && <p className="hero-desc"><Icon name="sparkle" size={18} /><span>{s.subtitle}</span></p>}
                  </div>
                  {s.linkUrl && s.buttonLabel && (
                    <div className="hero-cta">
                      <div className="row">
                        <BannerLink to={s.linkUrl} className="btn btn-light" tabIndex={active ? 0 : -1}>{s.buttonLabel}</BannerLink>
                        <BannerLink to={s.linkUrl} className="btn btn-light btn-icon-end" aria-label={s.buttonLabel} tabIndex={active ? 0 : -1}><Icon name="arrowUpRight" size={18} /></BannerLink>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <h1 className="visually-hidden">{s.title}</h1>
                  {s.linkUrl && <BannerLink to={s.linkUrl} className="hero-fill-link" aria-label={s.title} tabIndex={active ? 0 : -1} />}
                </>
              )}
            </div>
          )
        })}

        {many && (
          <div className="hero-nav">
            {!reduceMotion && (
              <button
                type="button"
                className="hero-nav-prev"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
              >
                <Icon name={userPaused ? 'play' : 'pause'} size={18} />
              </button>
            )}
            <button type="button" className="hero-nav-prev" onClick={() => go(-1)} aria-label="Previous slide"><Icon name="chevronLeft" size={20} /></button>
            <button type="button" className="hero-nav-next" onClick={() => go(1)} aria-label="Next slide"><Icon name="chevronRight" size={20} /></button>
          </div>
        )}
      </section>
    </div>
  )
}
