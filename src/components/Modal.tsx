import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { motion } from 'motion/react'
import { useVisualEffects } from './VisualEffects'
import './Modal.css'

const openPose = { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { enabled } = useVisualEffects()
  const [closing, setClosing] = useState(false)
  const [presented, setPresented] = useState(false)
  const closeRequested = useRef(false)

  function requestClose() {
    if (closeRequested.current) return
    closeRequested.current = true
    if (!enabled) onClose()
    else setClosing(true)
  }

  useLayoutEffect(() => {
    const element = dialog.current
    if (!element) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    const frame = requestAnimationFrame(() => setPresented(true))
    return () => {
      cancelAnimationFrame(frame)
      element.close()
      document.body.style.overflow = previousOverflow
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
    }
  }, [])
  return <motion.dialog
    ref={dialog} className="image-dialog" aria-label={title}
    data-motion={enabled ? 'on' : 'off'} data-state={closing ? 'closing' : 'open'}
    initial={enabled ? 'hidden' : false} animate={closing ? 'closed' : enabled && !presented ? 'hidden' : 'open'}
    variants={{
      hidden: { opacity: 0, y: 40, scale: .84, filter: 'blur(3px)' },
      open: openPose,
      closed: { opacity: 0, y: 12, scale: .98, filter: 'blur(0px)' },
    }}
    transition={{ duration: enabled ? closing ? .2 : .58 : 0, ease: [.22, .61, .36, 1], opacity: { duration: enabled ? .18 : 0 }, filter: { duration: enabled ? .28 : 0 } }}
    onAnimationComplete={definition => { if (definition === 'closed' && closeRequested.current) onClose() }}
    onCancel={event => { event.preventDefault(); requestClose() }}
    onClick={event => { if (event.target === event.currentTarget) requestClose() }}
  >
    <div className="dialog-content">
      <div className="dialog-heading"><div className="dialog-heading-copy"><span className="dialog-eyebrow">28 GRAMOS / ARCHIVO VISUAL</span><span className="dialog-title">{title}</span></div><button onClick={requestClose} className="icon-button" aria-label="Cerrar imagen" autoFocus><X size={21} /></button></div>
      {children}
    </div>
  </motion.dialog>
}
