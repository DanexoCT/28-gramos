import { assetUrl } from '../lib/assets'
import './BrandBackdrop.css'

const artworks = {
  hero: ['monogram-outline'],
  music: ['monogram-clean', 'wanted-sticker'],
  artists: ['cat-records', 'bubble-dark'],
  collaborators: ['monogram-outline'],
  events: ['pink-records', 'red-records'],
  collective: ['clique-records'],
  merch: ['drawing-board', 'graffiti-frame'],
  'merch-fill': ['bubble-light'],
  footer: ['bubble-light', 'star-patch'],
} as const

export function BrandBackdrop({ section }: { section: keyof typeof artworks }) {
  return <div className={`brand-backdrop brand-backdrop-${section}`} aria-hidden="true">
    {artworks[section].map(artwork => <span className={`brand-art brand-art-${artwork}`} key={artwork} style={{ backgroundImage: `url("${assetUrl(`images/brand-art/${artwork}.webp`)}")` }} />)}
  </div>
}
