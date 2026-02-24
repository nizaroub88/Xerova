import { useState } from 'react'

export function ImageWithFallback({ src, alt, className = '', fallbackSrc = 'https://placehold.co/1200x800/e2e8f0/334155?text=Image' }) {
  const [currentSrc, setCurrentSrc] = useState(src)

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setCurrentSrc(fallbackSrc)}
    />
  )
}
