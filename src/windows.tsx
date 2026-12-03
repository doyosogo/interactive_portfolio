import type { ReactNode } from 'react'
import { artwork, publicAssetUrl } from './assets'

type Art = (typeof artwork)[keyof typeof artwork]

export function PixelArt({ art, decorative = false }: { art: Art; decorative?: boolean }) {
  return <img className="pixel-art" src={publicAssetUrl(art.path)} width={art.width} height={art.height} alt={decorative ? '' : art.alt} />
}

export function ArtFigure({ art, label }: { art: Art; label: string }) {
  return (
    <figure>
      <PixelArt art={art} />
      <figcaption>{label}{art.placeholder && ' · Placeholder'}</figcaption>
    </figure>
  )
}

export function Window({ title, children, className = '', heading = false }: {
  title: string
  children: ReactNode
  className?: string
  heading?: boolean
}) {
  return (
    <div className={`window ${className}`}>
      <div className="title-bar">
        <span className="window-icon" aria-hidden="true" />
        {heading ? <h3>{title}</h3> : <span>{title}</span>}
        <span className="title-grip" aria-hidden="true" />
      </div>
      {children}
    </div>
  )
}
