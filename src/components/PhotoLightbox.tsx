import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useIsPresent } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Modal } from './Modal'
import { useVisualEffects } from './VisualEffects'
import './PhotoRail.css'
import './PhotoLightbox.css'

type Photo = { id: string; src: string; poster?: string; alt: string; caption: string; width: number; height: number }
const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 64, scale: .985 }),
  visible: { opacity: 1, x: 0, scale: 1 },
  leave: (direction: number) => ({ opacity: 0, x: direction * -64, scale: .985 }),
}

function SlidingPhoto({ photo, className, direction }: { photo: Photo; className: string; direction: number }) {
  const present = useIsPresent()
  return <motion.img className={`dialog-image ${className}`} src={photo.src} alt={present ? photo.alt : ''} aria-hidden={!present || undefined} width={photo.width} height={photo.height} custom={direction} variants={slide} initial="enter" animate="visible" exit="leave" transition={{ duration: .34, ease: [.16, 1, .3, 1] }} />
}

export function PhotoLightbox<T extends Photo>({ photos, selected, title, context, imageClassName = '', onSelect, onClose }: {
  photos: T[]; selected: T; title: string; context?: string; imageClassName?: string; onSelect: (photo: T) => void; onClose: () => void
}) {
  const { enabled } = useVisualEffects()
  const index = photos.findIndex(photo => photo.id === selected.id)
  const [direction, setDirection] = useState(1)
  const [loading, setLoading] = useState(false)
  const requestedIndex = useRef(index)
  const request = useRef(0)
  const pending = useRef<T | null>(null)

  useEffect(() => { if (!pending.current) requestedIndex.current = index }, [index])
  useEffect(() => () => { request.current++ }, [])

  // Warm both neighbours so the current image stays visible until its replacement is ready.
  useEffect(() => {
    if (!enabled) return
    for (const offset of [-1, 1]) {
      const image = new Image()
      image.src = photos[(index + offset + photos.length) % photos.length].src
      void image.decode().catch(() => {})
    }
  }, [enabled, index, photos])

  useEffect(() => {
    if (enabled || !pending.current) return
    request.current++
    onSelect(pending.current)
    pending.current = null
    setLoading(false)
  }, [enabled, onSelect])

  const move = useCallback(async (step: number) => {
    const nextIndex = (requestedIndex.current + step + photos.length) % photos.length
    requestedIndex.current = nextIndex
    const next = photos[nextIndex]
    const token = ++request.current
    pending.current = next
    if (enabled) {
      setLoading(true)
      const image = new Image()
      image.src = next.src
      await image.decode().catch(() => {})
      if (token !== request.current) return
    }
    pending.current = null
    setDirection(step)
    setLoading(false)
    onSelect(next)
  }, [enabled, onSelect, photos])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      void move(event.key === 'ArrowLeft' ? -1 : 1)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [move])

  return <Modal title={title} onClose={onClose}>
    <div className={`photo-lightbox-stage ${imageClassName}`} aria-busy={loading} data-direction={direction > 0 ? 'next' : 'previous'}>
      {enabled ? <AnimatePresence initial={false} custom={direction}>
        <SlidingPhoto key={selected.id} photo={selected} className={imageClassName} direction={direction} />
      </AnimatePresence> : <img className={`dialog-image ${imageClassName}`} src={selected.poster ?? selected.src} alt={selected.alt} width={selected.width} height={selected.height} />}
      {loading && <span className="photo-lightbox-loading" role="status">Cargando imagen…</span>}
    </div>
    {context && <div className="dialog-caption"><strong>{context}</strong>{selected.caption !== title && <p>{selected.caption}</p>}</div>}
    <div className="photo-lightbox-nav">
      <button type="button" onClick={() => void move(-1)} aria-label="Foto anterior"><ChevronLeft size={20} aria-hidden="true" /><span>Anterior</span></button>
      <span aria-live="polite">{index + 1} / {photos.length}</span>
      <button type="button" onClick={() => void move(1)} aria-label="Foto siguiente"><span>Siguiente</span><ChevronRight size={20} aria-hidden="true" /></button>
    </div>
  </Modal>
}
