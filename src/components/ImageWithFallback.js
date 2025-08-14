'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ImageWithFallback({
  src,
  fallback,
  alt,
  className,
  fill = false,
  width,
  height,
  priority = false,
  ...props
}) {
  const [imageSrc, setImageSrc] = useState(src)
  const [hasError, setHasError] = useState(false)

  const handleError = () => {
    if (!hasError) {
      setHasError(true)
      if (fallback) {
        setImageSrc(fallback)
      }
    }
  }

  // If there's an error and no fallback, show a gradient placeholder
  if (hasError && !fallback) {
    return (
      <div
        className={`bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center ${className}`}
        style={fill ? { position: 'absolute', inset: 0 } : { width, height }}
        {...props}
      >
        <div className="text-white text-center p-4">
          <div className="w-12 h-12 mx-auto mb-2 opacity-50">
            <svg fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="text-xs opacity-75">{alt}</p>
        </div>
      </div>
    )
  }

  const imageProps = {
    src: imageSrc,
    alt: alt || '',
    onError: handleError,
    className,
    priority,
    ...props
  }

  if (fill) {
    return <Image {...imageProps} fill />
  }

  return <Image {...imageProps} width={width} height={height} />
}
