import { useEffect, useRef, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { motion } from 'motion/react'
import { useVisualEffects } from './VisualEffects'
import './Modal.css'

export function Modal({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { enabled } = useVisualEffects()
  const [closing, setClosing] = useState(false)
  const closeRequested = useRef(false)

  function requestClose() {
    if (closeRequested.current) return
    closeRequested.current = true
    if (!enabled) onClose()
    else setClosing(true)
  }

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
    }
  }, [])
  return <motion.dialog ref={dialog} className="image-dialog" aria-label={title} data-motion={enabled ? 'on' : 'off'} data-state={closing ? 'closing' : 'open'} initial={enabled ? 'closed' : false} animate={closing ? 'closed' : 'open'} variants={{ open: { opacity: 1, y: 0, scale: 1 }, closed: { opacity: 0, y: 16, scale: .97 } }} transition={{ duration: enabled ? closing ? .2 : .32 : 0, ease: [.16, 1, .3, 1] }} onAnimationComplete={definition => { if (definition === 'closed' && closeRequested.current) onClose() }} onCancel={event => { event.preventDefault(); requestClose() }} onClick={event => { if (event.target === event.currentTarget) requestClose() }}>
    <div className="dialog-content">
      <div className="dialog-heading"><span>{title}</span><button onClick={requestClose} className="icon-button" aria-label="Cerrar imagen" autoFocus><X size={24} /></button></div>
      {children}
    </div>
  </motion.dialog>
}
