import { Children, useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { useVisualEffects } from './VisualEffects'
import './PhotoRail.css'

const AUTOPLAY_SPEED = 52

export function PhotoRail({ id, title, offset, total, suspended = false, children }: {
  id: string; title: string; offset: number; total: number; suspended?: boolean; children: ReactNode
}) {
  const track = useRef<HTMLDivElement>(null)
  const drag = useRef<{ pointerId: number; x: number; left: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const autoDirection = useRef(1)
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { paused: globallyPaused, reduced } = useVisualEffects()
  const count = Children.count(children)
  const [position, setPosition] = useState({ first: 0, last: 0, atStart: true, atEnd: false, progress: 0, visible: 1 })
  const [inView, setInView] = useState(false)
  const [focused, setFocused] = useState(false)
  const [interacting, setInteracting] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [paused, setPaused] = useState(false)
  const [settling, setSettling] = useState(false)
  const [motionRequested, setMotionRequested] = useState(false)
  const enabled = !globallyPaused && !document.hidden && (!reduced || motionRequested)
  const hasOverflow = position.visible < .999
  const playing = enabled && hasOverflow && inView && !paused && !focused && !interacting && !settling && !suspended

  const updatePosition = useCallback(() => {
    const element = track.current
    if (!element) return
    const bounds = element.getBoundingClientRect()
    const frames = Array.from(element.children)
    const first = frames.findIndex(frame => frame.getBoundingClientRect().right > bounds.left + 2)
    const last = frames.reduce((visible, frame, index) => frame.getBoundingClientRect().left < bounds.right - 2 ? index : visible, 0)
    const next = {
      first: Math.max(0, first), last: Math.max(0, last),
      atStart: element.scrollLeft <= 2,
      atEnd: element.scrollLeft + element.clientWidth >= element.scrollWidth - 2,
      progress: element.scrollWidth ? element.scrollLeft / element.scrollWidth : 0,
      visible: element.scrollWidth ? Math.min(1, element.clientWidth / element.scrollWidth) : 1,
    }
    setPosition(previous => Object.keys(next).every(key => previous[key as keyof typeof next] === next[key as keyof typeof next]) ? previous : next)
  }, [])

  useEffect(() => {
    const element = track.current
    if (!element) return
    const observer = new ResizeObserver(updatePosition)
    observer.observe(element)
    updatePosition()
    return () => observer.disconnect()
  }, [updatePosition, count])

  useEffect(() => {
    const element = track.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= .2), { threshold: .2 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const move = useCallback((direction: number) => {
    const element = track.current
    if (!element) return
    const frames = Array.from(element.children) as HTMLElement[]
    const origin = frames[0]?.offsetLeft ?? 0
    const limit = element.scrollWidth - element.clientWidth
    const stops = frames.map(frame => Math.min(limit, frame.offsetLeft - origin))
    const target = direction > 0
      ? stops.find(left => left > element.scrollLeft + 2) ?? limit
      : stops.reverse().find(left => left < element.scrollLeft - 2) ?? 0
    element.scrollTo({ left: target, behavior: enabled ? 'smooth' : 'instant' })
  }, [enabled])

  useEffect(() => {
    if (!playing) return
    const element = track.current
    if (!element) return
    let frame = 0
    let previousTime: number | null = null
    let left = element.scrollLeft
    function animate(time: number) {
      if (previousTime !== null && element) {
        const limit = element.scrollWidth - element.clientWidth
        left += autoDirection.current * AUTOPLAY_SPEED * Math.min(time - previousTime, 250) / 1000
        if (left >= limit) { left = limit; autoDirection.current = -1 }
        else if (left <= 0) { left = 0; autoDirection.current = 1 }
        element.scrollTo({ left, behavior: 'instant' })
      }
      previousTime = time
      frame = window.requestAnimationFrame(animate)
    }
    frame = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(frame)
  }, [playing])

  useEffect(() => () => { if (resumeTimer.current) clearTimeout(resumeTimer.current) }, [])

  useEffect(() => {
    if (enabled) return
    const element = track.current
    element?.scrollTo({ left: element.scrollLeft, behavior: 'instant' })
  }, [enabled])

  function deferAutoplay() {
    setSettling(true)
    if (resumeTimer.current) clearTimeout(resumeTimer.current)
    resumeTimer.current = setTimeout(() => setSettling(false), 1200)
  }

  function navigate(direction: number) {
    autoDirection.current = direction
    deferAutoplay()
    move(direction)
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      navigate(event.key === 'ArrowLeft' ? -1 : 1)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      const element = track.current
      element?.scrollTo({ left: event.key === 'Home' ? 0 : element.scrollWidth, behavior: enabled ? 'smooth' : 'instant' })
      deferAutoplay()
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    suppressClick.current = false
    setInteracting(true)
    event.currentTarget.scrollTo({ left: event.currentTarget.scrollLeft, behavior: 'instant' })
    if (event.pointerType !== 'mouse') return
    drag.current = { pointerId: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft, moved: false }
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    if (!gesture || gesture.pointerId !== event.pointerId) return
    const distance = event.clientX - gesture.x
    if (!gesture.moved && Math.abs(distance) < 6) return
    if (!gesture.moved) {
      gesture.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
      event.currentTarget.dataset.dragging = 'true'
      setDragging(true)
    }
    event.preventDefault()
    suppressClick.current = true
    event.currentTarget.scrollLeft = gesture.left - distance
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current
    drag.current = null
    setInteracting(false)
    setDragging(false)
    deferAutoplay()
    delete event.currentTarget.dataset.dragging
    if (!gesture?.moved) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
    const element = event.currentTarget
    const frames = Array.from(element.children) as HTMLElement[]
    const origin = frames[0]?.offsetLeft ?? 0
    const limit = element.scrollWidth - element.clientWidth
    const stops = frames.map(frame => Math.min(limit, frame.offsetLeft - origin))
    const closest = stops.reduce((best, left) => Math.abs(left - element.scrollLeft) < Math.abs(best - element.scrollLeft) ? left : best, 0)
    element.scrollTo({ left: closest, behavior: enabled ? 'smooth' : 'instant' })
  }

  return <div className="photo-rail" role="region" aria-roledescription="carrusel" aria-labelledby={`${id}-title`} data-playing={playing} data-dragging={dragging}
    onPointerLeave={() => { if (!drag.current?.moved) { drag.current = null; setInteracting(false) } }}
    onFocusCapture={event => { const target = event.target as HTMLElement; setFocused(!target.closest('.photo-rail-autoplay') && target.matches(':focus-visible')) }}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false) }}>
    <div className="photo-rail-heading">
      <div><h3 id={`${id}-title`}>{title}</h3><p>Desliza para explorar. Toca para ampliar.</p></div>
      <div className="photo-rail-controls">
        <button type="button" className="photo-rail-autoplay" onClick={() => { if (!enabled && reduced) { setMotionRequested(true); setPaused(false) } else setPaused(value => !value) }} disabled={globallyPaused || !hasOverflow} aria-label={`${paused || !enabled ? 'Reanudar' : 'Pausar'} carrusel: ${title}`} aria-controls={id}>
          {paused || !enabled ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          {playing && <span className="photo-rail-timer" aria-hidden="true" />}
        </button>
        <button type="button" onClick={() => navigate(-1)} disabled={position.atStart} aria-label={`Fotos anteriores: ${title}`} aria-controls={id}><ChevronLeft size={20} aria-hidden="true" /></button>
        <button type="button" onClick={() => navigate(1)} disabled={position.atEnd} aria-label={`Fotos siguientes: ${title}`} aria-controls={id}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
    <div id={id} ref={track} className="photo-rail-track" role="group" tabIndex={0} aria-label={`Fotografías: ${title}`} onScroll={updatePosition} onKeyDown={onKeyDown}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={finishDrag} onPointerCancel={finishDrag} onLostPointerCapture={() => { drag.current = null; setDragging(false); setInteracting(false); if (track.current) delete track.current.dataset.dragging }}
      onWheel={deferAutoplay} onDragStart={event => event.preventDefault()}
      onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false } }}>{children}</div>
    <div className="photo-rail-progress" aria-hidden="true"><span style={{ width: `${position.visible * 100}%`, left: `${position.progress * 100}%` }} /></div>
    <div className="photo-rail-footer"><span>EL ARCHIVO SIGUE.</span><span>{String(position.first + offset + 1).padStart(2, '0')}–{String(position.last + offset + 1).padStart(2, '0')} / {total} FOTOS</span></div>
  </div>
}
