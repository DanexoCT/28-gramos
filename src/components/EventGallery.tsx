import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Camera, FileImage, MapPin, Maximize2, Mic2 } from 'lucide-react'
import { formatEventDate } from '../data/content'
import { eventArchives, type EventArchive, type EventPhoto } from '../data/eventArchives'
import { Reveal } from './Primitives'
import { PhotoRail } from './PhotoRail'
import { PhotoLightbox } from './PhotoLightbox'
import { Modal } from './Modal'
import './EventArchive.css'

export function EventGallery({ event }: { event: EventArchive }) {
  const [selected, setSelected] = useState<EventPhoto | null>(null)
  const [flyerOpen, setFlyerOpen] = useState(false)
  const root = useRef<HTMLElement>(null)
  const cover = event.photos[0]
  const other = eventArchives.find(edition => edition.id !== event.id)
  const context = `${event.edition} · ${formatEventDate(event.date!)} · ${event.venue}`

  useEffect(() => {
    const element = root.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => { element.dataset.inView = String(entry.isIntersecting) }, { rootMargin: '80px' })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <section ref={root} id={event.galleryId} className="event-gallery section-space" data-theme={event.theme} data-event={event.id} data-ambient aria-labelledby={`${event.galleryId}-title`}>
    <div className="page-shell">
      <div className="event-gallery-navigation"><a className="event-back-link" href="#eventos"><ArrowLeft size={16} aria-hidden="true" />VOLVER AL ARCHIVO</a><nav aria-label="Cambiar de evento">{eventArchives.map(edition => <a key={edition.id} href={`#${edition.galleryId}`} aria-current={edition.id === event.id ? 'page' : undefined}>{edition.shortName}<span>{edition.date?.slice(0, 4)}</span></a>)}</nav></div>
      <Reveal>
        <div className="event-gallery-kicker"><span><Camera size={14} aria-hidden="true" />28FEST / {event.season}</span><span>EDICIÓN REALIZADA</span></div>
        <div className="event-gallery-heading"><h2 id={`${event.galleryId}-title`} tabIndex={-1}>{event.edition}</h2><span>{String(event.photos.length).padStart(2, '0')}<small>FOTOS / ARCHIVO</small></span></div>
        <div className="event-gallery-facts"><span><CalendarDays size={16} aria-hidden="true" /><time dateTime={event.date!}>{formatEventDate(event.date!)}</time></span><span><MapPin size={16} aria-hidden="true" />{event.venue}{event.city ? ` · ${event.city}` : ''}</span><span>{event.address}</span></div>
      </Reveal>
      <Reveal className="event-cover-wrap">
        <figure className="event-cover" style={{ '--cover-position': event.coverPosition } as CSSProperties}>
          <button type="button" className="event-photo-button event-cover-button" onClick={() => setSelected(cover)} aria-label={`Ampliar ${event.shortName}: ${cover.alt}`}>
            <img src={cover.src} srcSet={`${cover.thumbnail} 400w, ${cover.src} ${cover.width}w`} sizes="(max-width: 767px) 100vw, 92vw" width={cover.width} height={cover.height} alt={cover.alt} decoding="async" />
            <span className="event-cover-shade" aria-hidden="true" /><span className="event-photo-expand" aria-hidden="true"><Maximize2 size={19} /></span>
            <span className="event-cover-copy" aria-hidden="true"><span>{event.season}</span><strong>{event.tagline}</strong><span>{event.venue?.toUpperCase()}</span></span>
          </button>
          <figcaption><span>01 / {cover.caption}</span><span>{event.date?.slice(0, 4)} · 28 GRAMOS RECORDS</span></figcaption>
        </figure>
      </Reveal>
      <div className="event-story-row"><div><span className="event-directory-kicker">LA HISTORIA DE ESTA FECHA</span><p>{event.story}</p></div><div className="event-lineup">{event.lineup.length > 0 && <><h3><Mic2 size={15} aria-hidden="true" />EN EL ESCENARIO</h3><ul>{event.lineup.map(artist => <li key={artist}>{artist}</li>)}</ul></>}{event.image && <button type="button" className="event-flyer-link" onClick={() => setFlyerOpen(true)} aria-label={`Ver flyer de ${event.name}, ${event.edition}, evento realizado`}><FileImage size={16} aria-hidden="true" />VER FLYER ORIGINAL<ArrowRight size={16} aria-hidden="true" /></button>}</div></div>
      <PhotoRail id={event.theme === 'halloween' ? 'halloween-archive' : 'pool-party-archive'} title={event.galleryTitle} offset={1} total={event.photos.length} suspended={selected !== null || flyerOpen}>
        {event.photos.slice(1).map((photo, index) => <figure className="event-photo-frame" key={photo.id}>
          <button type="button" className="event-photo-button" onClick={() => setSelected(photo)} aria-label={`Ampliar ${event.shortName}: ${photo.alt}`}><img src={photo.src} srcSet={`${photo.thumbnail} 400w, ${photo.src} ${photo.width}w`} sizes="(max-width: 767px) 76vw, 340px" width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" /><span className="event-photo-expand" aria-hidden="true"><Maximize2 size={16} /></span></button>
          <figcaption><span>{photo.category}</span><span>{String(index + 2).padStart(2, '0')}</span></figcaption>
        </figure>)}
      </PhotoRail>
      {other && <a href={`#${other.galleryId}`} className="event-other-edition"><div><span>OTRA FECHA. LA MISMA CLICA.</span><strong>Explora {other.edition}<ArrowRight size={26} aria-hidden="true" /></strong></div><span>{formatEventDate(other.date!)}</span></a>}
    </div>
    {selected && <PhotoLightbox photos={event.photos} selected={selected} title={`${event.edition} / ${selected.caption}`} context={context} onSelect={setSelected} onClose={() => setSelected(null)} />}
    {flyerOpen && event.image && <Modal title={`${event.name} · ${event.edition} · Archivo`} onClose={() => setFlyerOpen(false)}><img className="dialog-image" src={event.image} alt={`Flyer de ${event.edition}`} width="1170" height="1161" /><div className="dialog-caption"><strong>EVENTO REALIZADO · {formatEventDate(event.date!)}</strong><p>{event.venue} · {event.address}</p></div></Modal>}
  </section>
}
