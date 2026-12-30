import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { brand } from '../data/content'
import { assetUrl } from '../lib/assets'
import { ExternalAnchor, InstagramIcon as Instagram, Reveal, SectionLabel, Stars, TikTokIcon, YouTubeIcon as Youtube } from './Primitives'
import { BrandBackdrop } from './BrandBackdrop'

export function Footer() {
  return <footer id="contacto" className="footer section-space page-shell" aria-labelledby="contact-title">
    <BrandBackdrop section="footer" />
    <Reveal><div className="section-topline"><SectionLabel number="06">TIRA LÍNEA</SectionLabel><Stars /></div><div className="footer-headline"><h2 id="contact-title">PURO 28.<br />SIN FILTRO.</h2><ExternalAnchor href={brand.instagram} className="contact-arrow" aria-label="Contactar con 28 Gramos Records en Instagram"><ArrowUpRight strokeWidth={1.2} aria-hidden="true" /></ExternalAnchor></div><div className="contact-row"><p>Música, fechas y prendas. Tira DM.</p><div className="footer-socials" role="group" aria-label="Redes de 28 Gramos Records"><ExternalAnchor href={brand.instagram} className="footer-social-link"><Instagram size={19} />{brand.handle}<ArrowUpRight size={18} aria-hidden="true" /></ExternalAnchor><ExternalAnchor href={brand.tiktok} className="footer-social-link"><TikTokIcon size={19} />TikTok<ArrowUpRight size={18} aria-hidden="true" /></ExternalAnchor><ExternalAnchor href={brand.youtube} className="footer-social-link"><Youtube size={19} aria-hidden="true" />YouTube<ArrowUpRight size={18} aria-hidden="true" /></ExternalAnchor></div></div></Reveal>
    <div className="footer-bottom"><a href="#inicio" className="footer-logo" aria-label="28 Gramos Records — volver al inicio"><img src={assetUrl('images/logo.webp?v=3')} alt="28 Gramos Records" width="768" height="572" loading="lazy" /></a><div className="footer-note"><span>28 GRAMOS RECORDS</span><span>BAJO. CALLE. LEALTAD.</span></div><a href="#inicio" className="back-to-top">VOLVER ARRIBA<ArrowUp size={16} aria-hidden="true" /></a></div>
  </footer>
}
