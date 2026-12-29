import { useState } from 'react'
import { ArrowUpRight, Camera, MapPin, Maximize2 } from 'lucide-react'
import { halloweenPhotos } from '../data/halloween'
import { brand, formatEventDate, type LabelEvent } from '../data/content'
import { ExternalAnchor, Reveal } from './Primitives'
import { PhotoRail } from './PhotoRail'
import { PhotoLightbox } from './PhotoLightbox'
import './HalloweenGallery.css'

type EventPhoto = (typeof halloweenPhotos)[number]

function HalloweenPhoto({ photo, index, featured = false, onSelect }: {
  photo: EventPhoto; index: number; featured?: boolean; onSelect: (photo: EventPhoto) => void
}) {
  return <div className={`halloween-frame ${featured ? 'halloween-feature' : ''}`}><figure>
    <button className="halloween-photo-button" onClick={() => onSelect(photo)} aria-label={`Ampliar Halloween: ${photo.alt}`}>
      <img src={photo.src} srcSet={`${photo.thumbnail} 400w, ${photo.src} ${photo.width}w`} sizes={featured ? '(max-width: 767px) 85vw, 60vw' : '(max-width: 767px) 45vw, 260px'} width={photo.width} height={photo.height} loading="lazy" decoding="async" alt={photo.alt} />
      <span className="halloween-expand" aria-hidden="true"><Maximize2 size={16} /></span>
    </button>
    <figcaption><span>{featured ? photo.caption : photo.category}</span><span className="halloween-frame-mark">{String(index + 1).padStart(2, '0')}</span></figcaption>
  </figure></div>
}

export function HalloweenGallery({ event }: { event: LabelEvent }) {
  const [selected, setSelected] = useState<EventPhoto | null>(null)

  return <section id="halloween-2026" className="halloween-gallery section-space" data-ambient aria-labelledby="halloween-title">
    <div className="page-shell">
      <Reveal>
        <div className="halloween-topline"><span><Camera size={15} aria-hidden="true" />28FEST / ARCHIVO FOTOGRÁFICO</span><span>{event.date && formatEventDate(event.date).toUpperCase()}</span></div>
        <div className="halloween-heading"><div><p className="halloween-edition">HALLOWEEN EDITION</p><h2 id="halloween-title">SE SOLTÓ<br /><span>EL DESMADRE.</span></h2></div><div className="halloween-intro"><p>La clica al frente. El bajo a reventar.<br />Halloween a lo 28. Sin bajarle.</p><span><MapPin size={14} aria-hidden="true" />{event.venue} · Zapopan</span></div></div>
      </Reveal>
      <div className="halloween-contact-sheet"><span>BAJO PESADO. NOCHE LARGA.</span><span>{halloweenPhotos.length} MOMENTOS / 2026</span></div>
      <Reveal className="halloween-lead">{halloweenPhotos.slice(0, 2).map((photo, index) => <HalloweenPhoto key={photo.id} photo={photo} index={index} featured onSelect={setSelected} />)}</Reveal>
      <div className="halloween-collage"><PhotoRail id="halloween-archive" title="La noche, de cerca" offset={2} total={halloweenPhotos.length} suspended={selected !== null}>{halloweenPhotos.slice(2).map((photo, index) => <HalloweenPhoto key={photo.id} photo={photo} index={index + 2} onSelect={setSelected} />)}</PhotoRail></div>
      <Reveal className="halloween-outro"><div><span>ESTA NOCHE YA ES HISTORIA.</span><p>Nos vemos en la próxima.</p></div><ExternalAnchor href={brand.instagram} className="button button-outline">Sigue las próximas fechas<ArrowUpRight size={17} aria-hidden="true" /></ExternalAnchor></Reveal>
    </div>
    {selected && <PhotoLightbox photos={halloweenPhotos} selected={selected} title={`28FEST / ${selected.caption}`} context={`HALLOWEEN EDITION · ${event.date ? formatEventDate(event.date).toUpperCase() : ''} · ${event.venue}`} onSelect={setSelected} onClose={() => setSelected(null)} />}
  </section>
}
