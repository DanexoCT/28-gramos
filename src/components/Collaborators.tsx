import { ArrowUpRight, AudioLines, Mic2 } from 'lucide-react'
import { collaborators } from '../data/collaborators'
import { BrandBackdrop } from './BrandBackdrop'
import { ExternalAnchor, InstagramIcon, Reveal, SectionLabel, SpotifyIcon } from './Primitives'
import './Collaborators.css'

export function Collaborators() {
  return <section id="colaboradores" className="collaborators-section section-space" data-ambient aria-labelledby="collaborators-title">
    <BrandBackdrop section="collaborators" />
    <div className="page-shell">
      <Reveal>
        <div className="section-topline"><SectionLabel number="05">COLABORADORES</SectionLabel><span className="micro-copy">TALENTO QUE SE SUMA AL 28.</span></div>
        <div className="collaborators-heading"><h2 id="collaborators-title">DETRÁS DEL<br /><span>SONIDO.</span></h2><p>El sonido también se construye en equipo.<br />Dale oído a quienes lo hacen posible.</p></div>
      </Reveal>
      <div className="collaborators-list">
        {collaborators.map(collaborator => <Reveal key={collaborator.id}>
          <article className="collaborator-card" data-kind={collaborator.liveHighlight ? 'live' : 'production'} aria-labelledby={`collaborator-${collaborator.id}`}>
            <div className="collaborator-visual">
              <span className="collaborator-visual-label">28 GRAMOS / CONEXIONES</span>
              <div className="collaborator-portrait" data-layout={collaborator.portraitLayout}><img src={collaborator.portrait} alt={collaborator.portraitAlt} width={collaborator.portraitWidth} height={collaborator.portraitHeight} loading="lazy" decoding="async" /></div>
              <span className="collaborator-visual-signature">{collaborator.signature}<span>{collaborator.discipline.toUpperCase()}</span></span>
            </div>
            <div className="collaborator-body">
              <span className="collaborator-role">{collaborator.liveHighlight ? <Mic2 size={16} aria-hidden="true" /> : <AudioLines size={16} aria-hidden="true" />}{collaborator.role}</span>
              <h3 id={`collaborator-${collaborator.id}`}>{collaborator.name}</h3>
              <ExternalAnchor className="collaborator-handle" href={collaborator.instagram} aria-label={`${collaborator.handle} en Instagram`}>{collaborator.handle}<ArrowUpRight size={16} aria-hidden="true" /></ExternalAnchor>
              <p className="collaborator-description">{collaborator.description}</p>
              {collaborator.featuredTrack && <div className="collaborator-work"><span>UNA COLABORACIÓN PARA ESCUCHAR</span><ExternalAnchor className="collaborator-track" href={collaborator.featuredTrack.url} aria-label={`Escuchar ${collaborator.featuredTrack.title}, con ${collaborator.name}, en Spotify`}><SpotifyIcon size={26} /><span><strong>{collaborator.featuredTrack.title}</strong><small>{collaborator.featuredTrack.artists}</small></span><ArrowUpRight size={20} aria-hidden="true" /></ExternalAnchor></div>}
              {collaborator.liveHighlight && <div className="collaborator-live-promo"><span>PRESENTACIONES EN VIVO</span><strong>{collaborator.liveHighlight.title}</strong><p>{collaborator.liveHighlight.description}</p></div>}
              <ExternalAnchor href={collaborator.instagram} className="button button-light collaborator-instagram"><InstagramIcon size={19} />{collaborator.instagramCta}<ArrowUpRight size={18} aria-hidden="true" /></ExternalAnchor>
            </div>
          </article>
        </Reveal>)}
      </div>
    </div>
  </section>
}
