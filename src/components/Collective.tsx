import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { gallery, type GalleryImage } from '../data/content'
import { Reveal, SectionLabel, Stars } from './Primitives'
import { PhotoLightbox } from './PhotoLightbox'
import { assetUrl } from '../lib/assets'
import { HerbLeaf } from './HerbDetails'
import { BrandBackdrop } from './BrandBackdrop'

export function Collective() {
  const [selected, setSelected] = useState<GalleryImage | null>(null)
  const renderPhoto = (photo: GalleryImage, index: number) => <Reveal key={photo.id} className={`gallery-photo gallery-photo-${index}`}>
    <button className="photo-button" onClick={() => setSelected(photo)} aria-label={`Ampliar: ${photo.alt}`}><img src={photo.src} srcSet={`${photo.thumbnail} ${photo.thumbnailWidth}w, ${photo.src} ${photo.width}w`} sizes={index === 0 ? '(max-width: 767px) 100vw, 62vw' : '(max-width: 767px) 90vw, 46vw'} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" /><span className="image-expand"><Maximize2 size={18} aria-hidden="true" /></span></button>
    <div className="photo-caption"><span>28GR / {String(index + 1).padStart(2, '0')}</span><span>{photo.caption}</span></div>
  </Reveal>
  return <>
    <section id="colectivo" className="collective-section section-space page-shell" data-ambient aria-labelledby="collective-title">
      <BrandBackdrop section="collective" />
      <Reveal><div className="section-topline"><SectionLabel number="03">LA CLICA</SectionLabel><span className="micro-copy">LOS MISMOS. EL MISMO CÓDIGO.</span></div>
        <div className="collective-heading"><h2 id="collective-title" className="section-title">LA CLICA.<br />PURO 28.</h2><div className="collective-intro"><div className="collective-symbols"><Stars /><HerbLeaf className="collective-herb" /></div><p>Los tuyos se reconocen sin hablar.<br />Mismo código. El bajo por delante.</p><span className="brand-signature">Con los míos, hasta el último track.</span></div></div>
      </Reveal>
      <div className="collective-gallery">
        {gallery.slice(0, 2).map(renderPhoto)}
        <img className="collective-brand-sticker" src={assetUrl('images/brand-art/hello-sticker.webp')} width="400" height="289" alt="" aria-hidden="true" loading="lazy" />
      </div>
      <div className="collective-additions">{gallery.slice(2).map((photo, index) => renderPhoto(photo, index + 2))}</div>
    </section>
    {selected && <PhotoLightbox photos={gallery} selected={selected} title={selected.caption} context="LA CLICA / 28 GRAMOS RECORDS" onSelect={setSelected} onClose={() => setSelected(null)} />}
  </>
}
