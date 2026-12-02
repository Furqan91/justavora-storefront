import { useState } from 'react'
import { Link } from 'react-router'

/**
 * YOUR LOGO: put it in `public/brand/` and name it `logo.svg` (best) or `logo.png`.
 * If neither file exists, the built-in text logo below is shown.
 */
const SOURCES = ['/brand/logo.svg', '/brand/logo.png', '/brand/Logo.svg', '/brand/Logo.png']

export function Logo({ onClick }: { onClick?: () => void }) {
  const [index, setIndex] = useState(0)
  const src = SOURCES[index]

  return (
    <Link to="/" className="logo" aria-label="Justavora home" onClick={onClick}>
      {src ? (
        <img className="logo-img" src={src} alt="Justavora" onError={() => setIndex((i) => i + 1)} />
      ) : (
        <>
          <span className="logo-mark" aria-hidden="true">J</span>
          <span>Justavora</span>
        </>
      )}
    </Link>
  )
}
