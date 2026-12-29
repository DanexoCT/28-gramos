import { halloweenEvent, poolPartyEvent, type LabelEvent } from './content'
import { halloweenPhotos } from './halloween'
import { poolPartyPhotos } from './poolParty'

export interface EventPhoto {
  id: string
  src: string
  thumbnail: string
  alt: string
  caption: string
  category: string
  width: number
  height: number
}

export interface EventArchive extends LabelEvent {
  galleryId: string
  shortName: string
  season: string
  theme: 'halloween' | 'pool'
  tagline: string
  story: string
  galleryTitle: string
  coverPosition: string
  lineup: string[]
  photos: EventPhoto[]
}

export const eventArchives: EventArchive[] = [
  {
    ...halloweenEvent,
    galleryId: 'halloween-2026',
    shortName: 'Halloween',
    season: 'HALLOWEEN EDITION',
    theme: 'halloween',
    tagline: 'SE SOLTÓ EL DESMADRE.',
    story: 'Disfraces, luces y el bajo a reventar. Una noche de esas que se quedan con la clica.',
    galleryTitle: 'La noche, de cerca',
    coverPosition: '50% 43%',
    lineup: ['Orlando Doble O', 'Comboe1'],
    photos: halloweenPhotos,
  },
  {
    ...poolPartyEvent,
    galleryId: 'pool-party-2025',
    shortName: 'Pool Party',
    season: 'SEMANA SANTA / 2025',
    theme: 'pool',
    tagline: 'LA CERVEZA FRÍA. EL BAJO CALIENTE.',
    story: 'La alberca, el escenario y los nuestros. Semana Santa se vivió al ritmo del 28.',
    galleryTitle: 'Así se vivió la pool',
    coverPosition: '50% 38%',
    lineup: [],
    photos: poolPartyPhotos,
  },
]

export function archiveFromHash(hash: string) {
  return eventArchives.find(event => hash === `#${event.galleryId}`)
}
