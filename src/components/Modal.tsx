import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { X } from 'lucide-react'
import { motion } from 'motion/react'
import { useVisualEffects } from './VisualEffects'
import './Modal.css'

const openPose = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, filter: 'blur(0px)' }
const openingPose = {
  opacity: [0, 1, 1, 1],
  x: [-36, 0, 0, 0],
  y: [150, -9, 5, 0],
  scale: [.38, 1.025, .97, 1],
  rotate: [-8, .65, -.3, 0],
  filter: ['blur(14px)', 'blur(0px)', 'blur(0px)', 'blur(0px)'],
}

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
      hidden: { opacity: 0, x: -36, y: 150, scale: .38, rotate: -8, filter: 'blur(14px)' },
      open: enabled ? openingPose : openPose,
      closed: { opacity: 0, x: 0, y: 16, scale: .97, rotate: 0, filter: 'blur(0px)' },
    }}
    transition={{ duration: enabled ? closing ? .2 : .95 : 0, ease: [.26, .65, .25, 1], times: [0, .48, .73, 1], opacity: { duration: enabled ? closing ? .2 : .12 : 0 } }}
    onAnimationComplete={definition => { if (definition === 'closed' && closeRequested.current) onClose() }}
    onCancel={event => { event.preventDefault(); requestClose() }}
    onClick={event => { if (event.target === event.currentTarget) requestClose() }}
  >
    <div className="dialog-content">
      <div className="dialog-heading"><span>{title}</span><button onClick={requestClose} className="icon-button" aria-label="Cerrar imagen" autoFocus><X size={24} /></button></div>
      {children}
      <span className="dialog-impact" aria-hidden="true" />
    </div>
  </motion.dialog>
}
