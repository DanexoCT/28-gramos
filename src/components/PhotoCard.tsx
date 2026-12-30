import { ArrowUpRight } from 'lucide-react'
import './PhotoCard.css'

type CardPhoto = { src: string; alt: string; width: number; height: number }

export function PhotoCard({ photo, number, title, eyebrow, label, className = '', buttonClassName = '', src = photo.src, srcSet, sizes, onOpen }: {
  photo: CardPhoto; number: number; title: string; eyebrow: string; label: string;
  className?: string; buttonClassName?: string; src?: string; srcSet?: string; sizes?: string; onOpen: () => void
}) {
  return <figure className={`photo-card ${className}`}>
    <button type="button" className={`photo-card-button ${buttonClassName}`} onClick={onOpen} aria-label={`${label} · ${title}`}>
      <span className="photo-card-media">
        <img src={src} srcSet={srcSet} sizes={sizes} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
        <span className="photo-card-index" aria-hidden="true"><span>28GR</span>{String(number).padStart(2, '0')}</span>
      </span>
      <span className="photo-card-caption"><span className="photo-card-copy"><small>{eyebrow}</small><strong>{title}</strong></span><span className="photo-card-open" aria-hidden="true"><ArrowUpRight size={17} /></span></span>
    </button>
  </figure>
}
