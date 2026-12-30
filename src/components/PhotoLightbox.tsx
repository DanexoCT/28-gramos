import { useCallback, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Modal } from './Modal'
import { useVisualEffects } from './VisualEffects'
import './PhotoRail.css'

type Photo = { id: string; src: string; poster?: string; alt: string; caption: string; width: number; height: number }

export function PhotoLightbox<T extends Photo>({ photos, selected, title, context, imageClassName = '', onSelect, onClose }: {
  photos: T[]; selected: T; title: string; context?: string; imageClassName?: string; onSelect: (photo: T) => void; onClose: () => void
}) {
  const { enabled } = useVisualEffects()
  const index = photos.findIndex(photo => photo.id === selected.id)
  const move = useCallback((direction: number) => {
    onSelect(photos[(index + direction + photos.length) % photos.length])
  }, [index, onSelect, photos])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [move])

  return <Modal title={title} onClose={onClose}>
    <img className={`dialog-image ${imageClassName}`} src={selected.poster && !enabled ? selected.poster : selected.src} alt={selected.alt} width={selected.width} height={selected.height} />
    {context && <div className="dialog-caption"><strong>{context}</strong><p>{selected.caption}</p></div>}
    <div className="photo-lightbox-nav">
      <button type="button" onClick={() => move(-1)} aria-label="Foto anterior"><ChevronLeft size={20} aria-hidden="true" /><span>Anterior</span></button>
      <span aria-live="polite">{index + 1} / {photos.length}</span>
      <button type="button" onClick={() => move(1)} aria-label="Foto siguiente"><span>Siguiente</span><ChevronRight size={20} aria-hidden="true" /></button>
    </div>
  </Modal>
}
