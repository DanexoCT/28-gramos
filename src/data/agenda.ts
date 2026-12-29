import { musicReleases } from './content'
import { eventArchives } from './eventArchives'

export interface AgendaEntry {
  id: string
  kind: 'release' | 'event'
  title: string
  date: string
  description: string
  location?: string
  href?: string
  linkLabel?: string
  external?: boolean
}

// Release dates supplied by the brand. Add official destinations when available.
export const announcedDates: AgendaEntry[] = [
  {
    id: 'release-lonely',
    kind: 'release',
    title: 'Lonely',
    date: '2026-12-31',
    description: 'McChakker',
  },
  {
    id: 'release-sonaba-sacarte-del-barrio',
    kind: 'release',
    title: 'Soñaba sacarte del barrio',
    date: '2027-01-10',
    description: 'Orlando Doble O',
  },
]

export const agendaEntries: AgendaEntry[] = [
  ...musicReleases.map(release => ({
    id: `release-${release.id}`,
    kind: 'release' as const,
    title: release.title,
    date: release.releasedOn,
    description: `${release.artist.name} · ${release.tracks.length} tracks`,
    href: release.platforms.find(platform => platform.label === 'Spotify')?.url ?? release.source,
    linkLabel: 'Escuchar álbum',
    external: true,
  })),
  ...eventArchives.map(event => ({
    id: event.id,
    kind: 'event' as const,
    title: event.edition!,
    date: event.date!,
    description: `${event.venue} · ${event.address}`,
    location: event.venue!,
    href: `#${event.galleryId}`,
    linkLabel: 'Ver fotos del evento',
    external: false,
  })),
  ...announcedDates,
].sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title))
