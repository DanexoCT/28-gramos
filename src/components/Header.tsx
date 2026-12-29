import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, Pause, Play, X } from 'lucide-react'
import { brand, navigation } from '../data/content'
import { assetUrl } from '../lib/assets'
import { ExternalAnchor, InstagramIcon as Instagram } from './Primitives'
import { useVisualEffects } from './VisualEffects'

export function Header() {
  const { paused, reduced, toggle: toggleMotion } = useVisualEffects()
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState(navigation[0].href)
  const toggle = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    const sections = navigation.flatMap(item => {
      const element = document.getElementById(item.href.slice(1))
      return element ? [{ href: item.href, element }] : []
    })
    let frame = 0

    const update = () => {
      frame = 0
      const headerBottom = nav.current?.closest('header')?.getBoundingClientRect().bottom ?? 90
      const marker = headerBottom + Math.min(160, innerHeight * .18)
      let current = navigation[0].href
      for (const section of sections) {
        if (section.element.getBoundingClientRect().top <= marker) current = section.href
      }
      if (Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2) current = navigation.at(-1)!.href
      setActiveSection(current)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    for (const element of [document.querySelector('main'), document.querySelector('footer'), nav.current?.closest('header')]) {
      if (element) observer.observe(element)
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    update()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() }
    }
    const closeOutside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node) && !toggle.current?.contains(event.target as Node)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOutside)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOutside)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  return <header className="site-header">
    <div className="header-inner page-shell flex items-center justify-between">
      <a className="brand-logo" href="#inicio" aria-label="28 Gramos Records — Inicio" onClick={() => setOpen(false)}><img src={assetUrl('images/logo.webp?v=3')} alt="28 Gramos Records" width="768" height="572" /></a>
      <nav ref={nav} id="main-navigation" aria-label="Navegación principal" className={`main-navigation ${open ? 'is-open' : ''}`}>
        {navigation.map(item => <a key={item.href} href={item.href} aria-current={activeSection === item.href ? 'location' : undefined} onClick={() => setOpen(false)}>{item.label}</a>)}
        <ExternalAnchor href={brand.instagram} className="mobile-instagram"><Instagram size={18} />Instagram<ArrowUpRight size={17} /></ExternalAnchor>
      </nav>
      <div className="header-actions flex items-center gap-4">
        {!reduced && <button className="motion-toggle icon-button" onClick={toggleMotion} aria-label="Pausar animaciones" aria-pressed={paused} title={paused ? 'Reanudar animaciones' : 'Pausar animaciones'}>{paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}</button>}
        <ExternalAnchor className="header-instagram" href={brand.instagram} aria-label="28 Gramos Records en Instagram"><Instagram size={17} /><span>Instagram</span><ArrowUpRight size={14} /></ExternalAnchor>
        <button ref={toggle} className="menu-toggle icon-button" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</button>
      </div>
    </div>
  </header>
}
