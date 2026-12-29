import { ArrowUpRight, ChevronDown, Disc3 } from 'lucide-react'
import { musicReleases, formatEventDate } from '../data/content'
import { ExternalAnchor, Reveal, SectionLabel, SpotifyIcon, Stars } from './Primitives'
import { SoundBars } from './VisualEffects'
import { AmazonMusicIcon, AppleMusicIcon } from './PlatformIcons'
import { BrandBackdrop } from './BrandBackdrop'
import { assetUrl } from '../lib/assets'

export function Music() {
  return <section id="musica" className="music-section section-space page-shell" data-ambient aria-labelledby="music-title">
    <BrandBackdrop section="music" />
    <Reveal><div className="section-topline"><SectionLabel number="01">SONIDO SIN FILTRO</SectionLabel><span className="music-topline-note"><SoundBars /><span className="micro-copy">DÉJALO RETUMBAR.</span></span></div>
      <h2 id="music-title" className="section-title">BAJO <span className="outline-text">PESADO.</span></h2>
    </Reveal>
    {musicReleases.map((release, index) => <article key={release.id} id={`release-${release.id}`} className="release-grid" aria-labelledby={`release-${release.id}-title`}>
      {index > 0 && <span className="release-brand-sticker" aria-hidden="true" style={{ backgroundImage: `url("${assetUrl('images/brand-art/star-patch.webp')}")` }} />}
      <Reveal className="release-artwork"><div className="artwork-frame"><img src={release.artwork} alt={`Portada de ${release.title}, de ${release.artist.name}`} width="1000" height="1000" loading="lazy" /><div className="artwork-label"><Disc3 size={15} /><span>{release.artworkLabel}</span></div></div><span className="artwork-side-note" aria-hidden="true">PONLO A RETUMBAR. / 28GR</span></Reveal>
      <Reveal className="release-info">
        <div className="release-kicker"><span className="tiny-red-line" />EN LA ROTACIÓN<span>ÁLBUM / {release.releasedOn.slice(0, 4)}</span></div>
        <Stars className="release-stars" />
        <h3 id={`release-${release.id}-title`}>{release.title}</h3>
        <p className="artist-name">{release.artist.name}</p>
        <p className="release-description">{release.tracks.length} tracks. Cero relleno.<br />{release.artist.name}. Crudo y sin filtro.</p>
        <div className="release-metadata"><span>{release.tracks.length} TRACKS</span><span>{formatEventDate(release.releasedOn).toUpperCase()}</span></div>
        <div className="platform-links">{release.platforms.map(platform => <ExternalAnchor key={platform.label} href={platform.url} className={`button ${platform.label === 'Spotify' ? 'button-spotify' : 'button-outline'}`}>{platform.label === 'Spotify' ? <SpotifyIcon size={19} /> : platform.label === 'Apple Music' ? <AppleMusicIcon size={19} /> : <AmazonMusicIcon size={20} />}{platform.label}<ArrowUpRight size={17} /></ExternalAnchor>)}</div>
        <details className="tracklist"><summary>EXPLORAR LOS {release.tracks.length} TRACKS<ChevronDown size={17} aria-hidden="true" /></summary><ol>{release.tracks.map(track => <li key={track.title}><span>{track.title}{track.featuring && <small>FT. {track.featuring}</small>}</span></li>)}</ol></details>
        <p className="release-credit">{release.copyright}</p>
      </Reveal>
    </article>)}
  </section>
}
