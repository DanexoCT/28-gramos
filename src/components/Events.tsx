import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, CalendarDays, Camera, MapPin, Waves } from 'lucide-react'
import { brand, events, formatEventDate, getEventStatus } from '../data/content'
import { archiveFromHash, eventArchives } from '../data/eventArchives'
import { ExternalAnchor, Reveal, SectionLabel, Stars } from './Primitives'
import { SceneAtmosphere } from './VisualEffects'
import { EventGallery } from './EventGallery'
import './EventArchive.css'
import { BrandBackdrop } from './BrandBackdrop'

export function Events() {
  const [now, setNow] = useState(() => new Date())
  const [hash, setHash] = useState(() => window.location.hash)
  const active = archiveFromHash(hash)
  const next = events.find(event => getEventStatus(event, now) === 'próximo')

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000)
    const onHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHashChange)
    return () => { window.clearInterval(timer); window.removeEventListener('hashchange', onHashChange) }
  }, [])

  useEffect(() => {
    if (!active) return
    const previousTitle = document.title
    document.title = `${active.edition} · ${active.date?.slice(0, 4)} — 28 Gramos Records`
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(active.galleryId)?.scrollIntoView({ block: 'start', behavior: 'instant' })
      document.getElementById(`${active.galleryId}-title`)?.focus({ preventScroll: true })
    })
    return () => { window.cancelAnimationFrame(frame); document.title = previousTitle }
  }, [active])

  return <>
    <section id="eventos" className="events-section event-directory section-space" data-ambient aria-labelledby="events-title">
      <BrandBackdrop section="events" />
      <SceneAtmosphere festival />
      <div className="page-shell">
        <Reveal>
          <div className="section-topline"><SectionLabel number="03">NOCHES QUE DEJARON MARCA</SectionLabel><Stars /></div>
          <div className="event-directory-heading"><h2 id="events-title">28FEST.<br /><span>ASÍ SE VIVIÓ.</span></h2><div><span className="event-directory-kicker">EL ARCHIVO DEL 28</span><p>Cada fecha tiene su propia historia.<br />Elige una edición. Vuelve a estar ahí.</p><span className="event-directory-count">{eventArchives.length} EDICIONES / {eventArchives.reduce((total, event) => total + event.photos.length, 0)} MOMENTOS</span></div></div>
        </Reveal>
        <div className="event-archive-grid">
          {eventArchives.map((event, index) => {
            const cover = event.photos[0]
            return <Reveal key={event.id} className="event-archive-card"><article data-theme={event.theme} aria-labelledby={`${event.galleryId}-card-title`}>
              <a className="event-card-link" href={`#${event.galleryId}`} aria-label={`Ver evento: ${event.edition}`}>
                <div className="event-card-image" style={{ '--cover-position': event.coverPosition } as CSSProperties}>
                  <img src={cover.src} srcSet={`${cover.thumbnail} 400w, ${cover.src} ${cover.width}w`} sizes="(max-width: 767px) 90vw, 46vw" alt={cover.alt} width={cover.width} height={cover.height} loading="lazy" decoding="async" />
                  <span className="event-card-edition">{event.theme === 'pool' ? <Waves size={15} aria-hidden="true" /> : <Camera size={15} aria-hidden="true" />}{event.season}</span>
                  <span className="event-card-number" aria-hidden="true">0{index + 1}</span>
                  <span className="event-card-photo-count"><Camera size={14} aria-hidden="true" />{event.photos.length} FOTOS</span>
                  <span className="event-card-open" aria-hidden="true"><ArrowUpRight size={25} /></span>
                </div>
                <div className="event-card-body">
                  <div className="event-card-title-row"><h3 id={`${event.galleryId}-card-title`}>{event.edition}</h3><span className="status-badge">REALIZADO</span></div>
                  <p className="event-card-tagline">{event.tagline}</p>
                  <div className="event-card-meta"><span><CalendarDays size={14} aria-hidden="true" /><time dateTime={event.date!}>{formatEventDate(event.date!)}</time></span><span><MapPin size={14} aria-hidden="true" />{event.venue}</span></div>
                  <div className="event-card-bottom"><span>VER FOTOS Y DETALLES</span><ArrowRight size={18} aria-hidden="true" /></div>
                </div>
              </a>
            </article></Reveal>
          })}
        </div>
        <Reveal className="event-next-band"><div><span>LA NOCHE NO SE ACABA.</span><h3>{next ? `${next.name} · ${next.edition}` : 'La próxima fecha se anuncia aquí.'}</h3></div><ExternalAnchor href={next?.infoUrl ?? brand.instagram} className="button button-outline">Cacha la próxima fecha<ArrowUpRight size={17} aria-hidden="true" /></ExternalAnchor></Reveal>
      </div>
    </section>
    {active && <EventGallery key={active.id} event={active} />}
  </>
}
