import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { publicAssetUrl } from './assets'
import { rostarooGallery, rostarooLogo, rostarooPreview, type GalleryDevice, type Screenshot } from './rostarooCaptures'

const devices = ['Desktop', 'Mobile'] as const

function Capture({ shot, className }: { shot: Screenshot; className?: string }) {
  return (
    <img className={className} src={publicAssetUrl(shot.path)} width={shot.width} height={shot.height}
      alt={shot.alt} loading="lazy" decoding="async" />
  )
}

export function RostarooPreview() {
  return (
    <figure className="rostaroo-preview">
      <Capture shot={rostarooPreview} className="rostaroo-preview-image" />
      <figcaption>
        <img className="rostaroo-logo" src={publicAssetUrl(rostarooLogo.path)}
          width={rostarooLogo.width} height={rostarooLogo.height} alt="Rostaroo logo" loading="lazy" />
        {rostarooPreview.caption}
      </figcaption>
    </figure>
  )
}

export function RostarooGallery({ exitButton }: { exitButton: RefObject<HTMLButtonElement | null> }) {
  const [device, setDevice] = useState<GalleryDevice>('Desktop')
  const [showMore, setShowMore] = useState(false)
  const [index, setIndex] = useState<number | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const { images, featured } = rostarooGallery[device]
  const enlarged = index !== null

  useLayoutEffect(() => {
    if (enlarged) {
      exitButton.current?.focus()
    } else if (trigger.current) {
      trigger.current.focus()
      trigger.current = null
    }
  }, [enlarged, exitButton])

  function step(direction: number) {
    setIndex(current => current === null ? null : (current + direction + images.length) % images.length)
  }

  return (
    <div className="rostaroo-gallery">
      <div hidden={enlarged}>
        <div className="gallery-controls" role="group" aria-label="Screenshot device">
          {devices.map(option => (
            <button className="button" type="button" key={option} aria-pressed={device === option}
              onClick={() => {
                setDevice(option)
                if (option !== device) setShowMore(false)
              }}>{option}</button>
          ))}
        </div>
        <div className={`rostaroo-thumbnails ${device.toLowerCase()}`}>
          {images.slice(0, showMore ? images.length : featured).map((shot, position) => (
            <button className="gallery-thumbnail" type="button" key={shot.path}
              aria-label={`Enlarge ${shot.caption}`}
              onClick={event => {
                trigger.current = event.currentTarget
                setIndex(position)
              }}>
              <Capture shot={shot} />
              <span>{shot.caption}</span>
            </button>
          ))}
        </div>
        <button type="button" className="button" aria-expanded={showMore}
          onClick={() => setShowMore(value => !value)}>
          {showMore ? 'Show fewer screenshots' : `More screenshots (${images.length - featured})`}
        </button>
      </div>
      {index !== null && (
        <div className="rostaroo-viewer" role="group" aria-label={`Enlarged ${device.toLowerCase()} screenshot`}
          onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey) return
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault()
              step(event.key === 'ArrowLeft' ? -1 : 1)
            }
          }}>
          <div className="gallery-controls">
            <button className="button" type="button" ref={exitButton} onClick={() => setIndex(null)}>Back to screenshots</button>
            <button className="button" type="button" onClick={() => step(-1)}>Previous</button>
            <button className="button" type="button" onClick={() => step(1)}>Next</button>
          </div>
          <figure>
            <img src={publicAssetUrl(images[index].path)} width={images[index].width} height={images[index].height}
              alt={images[index].alt} decoding="async" />
            <figcaption aria-live="polite">{images[index].caption} · {index + 1} of {images.length}</figcaption>
          </figure>
        </div>
      )}
    </div>
  )
}
