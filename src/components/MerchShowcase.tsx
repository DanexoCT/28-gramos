import { useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Maximize2 } from 'lucide-react'
import { brand } from '../data/content'
import { merchProducts } from '../data/merchProducts'
import { assetUrl } from '../lib/assets'
import { ExternalAnchor } from './Primitives'
import { PhotoLightbox } from './PhotoLightbox'
import './MerchShowcase.css'

type Product = (typeof merchProducts)[number]
const backgroundStyle = {
  '--merch-wall-image': `url("${assetUrl('images/merch/concrete-graffiti.webp')}")`,
  '--merch-wall-image-small': `url("${assetUrl('images/merch/concrete-graffiti-800.webp')}")`,
} as CSSProperties

export function MerchShowcase() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [focusedId, setFocusedId] = useState<string | null>(null)
  const [selected, setSelected] = useState<Product | null>(null)
  const stage = useRef<HTMLDivElement>(null)

  return <section className="merch-showcase" aria-labelledby="merch-showcase-title" style={backgroundStyle}>
    <div className="merch-showcase-heading">
      <div><span className="merch-kicker">LA MERCH / 4 DISEÑOS</span><h3 id="merch-showcase-title">ELIGE TU SELLO<span>.</span></h3></div>
      <p className="merch-showcase-hint"><span className="merch-pointer-hint">Pasa el cursor por una playera.<br />Haz clic para verla de cerca.</span><span className="merch-touch-hint">Toca una playera para verla de cerca.</span></p>
    </div>
    <div ref={stage} className="merch-product-stage" data-engaged={activeId !== null} onPointerLeave={() => setActiveId(focusedId)}>
      <div className="merch-product-rack" role="list" aria-label="Diseños de playeras de 28 Gramos">
        {merchProducts.map((product, index) => <div className="merch-product" role="listitem" key={product.id} data-active={activeId === product.id} style={{ '--shirt-angle': product.angle, '--shirt-offset': product.offset } as CSSProperties} onPointerEnter={event => { if (event.pointerType !== 'touch') setActiveId(product.id) }}>
          <button type="button" className="merch-product-pick" aria-label={`Ampliar playera: ${product.name}, ${product.color.toLowerCase()}, corte ${product.fit.toLowerCase()}`} onClick={() => setSelected(product)} onFocus={() => { setFocusedId(product.id); setActiveId(product.id) }} onBlur={event => { setFocusedId(null); if (!stage.current?.contains(event.relatedTarget as Node | null)) setActiveId(null) }}>
            <span className="merch-product-visual"><img src={product.src} srcSet={`${product.thumbnail} 400w, ${product.src} 784w`} sizes="(max-width: 767px) 52vw, 30vw" width={product.width} height={product.height} alt={product.alt} loading="lazy" decoding="async" draggable={false} /></span>
            <span className="merch-product-caption"><span className="merch-product-number" aria-hidden="true">0{index + 1}</span><span><strong>{product.name}</strong><small>{product.color} · {product.fit}</small></span><Maximize2 size={14} aria-hidden="true" /></span>
          </button>
        </div>)}
      </div>
    </div>
    <div className="merch-showcase-footer"><span>CUATRO DISEÑOS. UN MISMO CÓDIGO.</span><ExternalAnchor href={brand.instagram}>Pregunta por tu playera<ArrowUpRight size={16} aria-hidden="true" /></ExternalAnchor></div>
    {selected && <PhotoLightbox photos={merchProducts} selected={selected} title={selected.name} context="28 GRAMOS / PLAYERAS" imageClassName="merch-product-detail-image" onSelect={setSelected} onClose={() => setSelected(null)} />}
  </section>
}
