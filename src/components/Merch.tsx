import { useState } from 'react'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { brand } from '../data/content'
import { merchPhotos } from '../data/merch'
import { ExternalAnchor, Reveal, SectionLabel, Stars } from './Primitives'
import { PhotoRail } from './PhotoRail'
import { PhotoLightbox } from './PhotoLightbox'
import { useVisualEffects } from './VisualEffects'
import { BrandBackdrop } from './BrandBackdrop'
import { MerchShowcase } from './MerchShowcase'
import './Merch.css'

type MerchPhoto = (typeof merchPhotos)[number]

function MerchFrame({ photo, featured = false, onSelect }: {
  photo: MerchPhoto; featured?: boolean; onSelect: (photo: MerchPhoto) => void
}) {
  const { enabled } = useVisualEffects()
  const showPoster = photo.poster && !enabled
  return <div className={`merch-frame merch-frame-${photo.layout} merch-shot-${photo.id} ${featured ? 'merch-feature' : ''}`}><figure>
    <button className="merch-image-button" onClick={() => onSelect(photo)} aria-label={`Ampliar merch: ${photo.alt}`}>
      <img src={showPoster ? photo.poster : photo.src} srcSet={showPoster ? undefined : `${photo.thumbnail} 400w, ${photo.src} ${photo.width}w`} sizes={featured ? '(max-width: 767px) 85vw, 50vw' : '(max-width: 767px) 45vw, 260px'} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" decoding="async" />
      <span className="merch-expand" aria-hidden="true"><Maximize2 size={16} /></span>
    </button>
    <figcaption><span>{photo.caption}</span><span className="merch-frame-mark" aria-hidden="true">28GR</span></figcaption>
  </figure></div>
}

export function Merch() {
  const [selected, setSelected] = useState<MerchPhoto | null>(null)

  return <section id="merch" className="merch-lookbook section-space" data-ambient aria-labelledby="merch-title">
    <BrandBackdrop section="merch" />
    <div className="page-shell">
      <Reveal>
        <div className="section-topline"><SectionLabel number="04">EL CÓDIGO SE PORTA</SectionLabel><span className="merch-archive-label">28GR / ARCHIVO VISUAL</span></div>
        <div className="merch-heading"><div><span className="merch-kicker">MERCH / 28 GRAMOS</span><h2 id="merch-title">EL CÓDIGO<br /><span>SE PORTA.</span></h2></div><div className="merch-intro"><Stars /><p>Prendas, detalles y los nuestros.<br />El 28, puesto en la calle.</p><span className="brand-signature">Puesto pa’ la calle.</span></div></div>
      </Reveal>
      <MerchShowcase />
      <div className="merch-contact-sheet"><span>DE CERCA. SIN POSE.</span><span>LOOKBOOK / {merchPhotos.length} TOMAS</span></div>
      <div className="merch-collage">
        <Reveal className="merch-lead">
          <div className="merch-primary"><MerchFrame photo={merchPhotos[0]} featured onSelect={setSelected} /><div className="merch-logo-fill"><BrandBackdrop section="merch-fill" /></div></div>
          <div className="merch-side"><div className="merch-side-copy"><span>28 GRAMOS / STREETWEAR</span><p>MISMO SELLO.<br /><em>OTRA FORMA.</em></p><span>Del estudio a la calle.</span></div><MerchFrame photo={merchPhotos[1]} featured onSelect={setSelected} /></div>
        </Reveal>
        <PhotoRail id="merch-archive" title="Puesto pa’ la calle" offset={2} total={merchPhotos.length} suspended={selected !== null}>
          {merchPhotos.slice(2).map(photo => <MerchFrame key={photo.id} photo={photo} onSelect={setSelected} />)}
        </PhotoRail>
      </div>
      <Reveal className="merch-outro"><div><span className="merch-kicker">LLEVA EL CÓDIGO.</span><p>¿Cuál va contigo?</p></div><ExternalAnchor href={brand.instagram} className="button button-light">Pregunta por las prendas<ArrowUpRight size={18} aria-hidden="true" /></ExternalAnchor><span className="merch-contact-note">TIRA DM A {brand.handle.toUpperCase()}</span></Reveal>
    </div>
    {selected && <PhotoLightbox photos={merchPhotos} selected={selected} title={selected.caption} onSelect={setSelected} onClose={() => setSelected(null)} />}
  </section>
}
