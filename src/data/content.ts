import { assetUrl } from '../lib/assets'
import { newCollectivePhotos } from './editorialPhotos'

export interface Artist {
  id: string
  name: string
}

export interface ExternalLink {
  label: string
  url: string
}

export interface Track {
  title: string
  featuring?: string
}

export interface Release {
  id: string
  title: string
  artist: Artist
  artwork: string
  artworkLabel: string
  copyright: string
  releasedOn: string
  tracks: Track[]
  platforms: ExternalLink[]
  source: string
}

export type EventStatus = 'próximo' | 'realizado' | 'por anunciar'

export interface LabelEvent {
  id: string
  name: string
  edition: string | null
  date: string | null
  venue: string | null
  address?: string
  city?: string
  image: string | null
  infoUrl?: string
}

export interface GalleryImage {
  id: string
  src: string
  thumbnail: string
  thumbnailWidth: number
  alt: string
  caption: string
  width: number
  height: number
}

export const brand = {
  name: '28 Gramos Records',
  instagram: 'https://www.instagram.com/28gramosrecords/',
  tiktok: 'https://www.tiktok.com/@28gramosrecords',
  youtube: 'https://youtu.be/dON6Vg6ygag',
  handle: '@28gramosrecords',
}

export const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Música', href: '#musica' },
  { label: 'Artistas', href: '#artistas' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'La clica', href: '#colectivo' },
  { label: 'Merch', href: '#merch' },
  { label: 'Colaboradores', href: '#colaboradores' },
  { label: 'Contacto', href: '#contacto' },
]

export const featuredRelease: Release = {
  id: '5-estrellas',
  title: '5 ESTRELLAS',
  artist: { id: 'orlando-doble-o', name: 'Orlando Doble O' },
  artwork: assetUrl('images/5-estrellas.webp'),
  artworkLabel: '28 GRAMOS RECORDS × VAST GROOVE RECORDS',
  copyright: '℗ 2026 28GramosRecords & VastGrooveRecords',
  releasedOn: '2026-10-01',
  source: 'https://music.apple.com/us/album/5-estrellas/6810184416',
  platforms: [
    { label: 'Spotify', url: 'https://open.spotify.com/album/4CTfRPq2XHiAT4AgysxKav' },
    { label: 'Apple Music', url: 'https://music.apple.com/us/album/5-estrellas/6810184416' },
    { label: 'Amazon Music', url: 'https://music.amazon.co.uk/albums/B0HJ8FF33S' },
  ],
  tracks: [
    { title: 'AMOR DE DISCOTEK', featuring: 'Jaredsson, ANDREWELL' },
    { title: 'RON AL VASO', featuring: 'McChakker, Danny BR' },
    { title: 'OYE GIRL' },
    { title: 'GALACTIC' },
    { title: 'SHORTY' },
    { title: 'miami bitch', featuring: 'Comboe1, Jaredsson' },
    { title: 'ES IA' },
    { title: 'DIOSA' },
    { title: 'DURO', featuring: 'Jaredsson' },
    { title: 'KBRONES', featuring: 'Jaredsson' },
    { title: 'MAÑOSO V2' },
    { title: 'QUIEN ES TU CLICA', featuring: 'JaguarG' },
    { title: 'TM' },
    { title: 'KAWAZAKI', featuring: 'Roblessed' },
    { title: 'TU MALIANT' },
  ],
}

export const jaguarRelease: Release = {
  id: 'jaguarg',
  title: 'JAGUARG',
  artist: { id: 'jaguarg', name: 'JaguarG' },
  artwork: assetUrl('images/jaguarg-album.webp'),
  artworkLabel: 'JAGUARG / ÁLBUM',
  copyright: '℗ 2024 Marco Antonio Islas Salgado',
  releasedOn: '2025-03-15',
  source: 'https://music.apple.com/mx/album/jaguarg/1799223008',
  platforms: [
    { label: 'Spotify', url: 'https://open.spotify.com/album/7N3tOG96iN4DVGEvd2AVR4' },
    { label: 'Apple Music', url: 'https://music.apple.com/mx/album/jaguarg/1799223008' },
    { label: 'Amazon Music', url: 'https://music.amazon.com/albums/B0DYVNQX9P' },
  ],
  tracks: [
    { title: 'Black Rock', featuring: 'comboe1' },
    { title: 'Qué será de ti.', featuring: 'XYMX.G' },
    { title: 'Parte de la ¨O¨', featuring: 'Buxer' },
    { title: 'Bluelabel', featuring: 'Valerio Quezada' },
    { title: 'Cash Money', featuring: 'YMG GANG' },
    { title: 'Dinero Blanco', featuring: 'Armando Tello' },
    { title: 'Nadie.', featuring: 'Jaredsson' },
    { title: 'Cortez 72.' },
    { title: 'Dando el Gallo.' },
    { title: 'Barrio' },
    { title: 'No eres mía.' },
    { title: 'Hasta el suelo.' },
    { title: 'Luna Reflejada.' },
    { title: 'Pa la calle se pego.' },
    { title: 'La moraleja.' },
    { title: 'Tengo Tiempo.' },
  ],
}

export const musicReleases: Release[] = [featuredRelease, jaguarRelease]

export const halloweenEvent: LabelEvent = {
  id: '28fest-halloween-2026',
  name: '28Fest',
  edition: 'Halloween Edition',
  date: '2026-10-17',
  venue: 'Terraza Diamante',
  address: 'Colima 105, El Mante, Zapopan',
  city: 'Zapopan',
  image: assetUrl('images/comboe1.webp'),
}

export const poolPartyEvent: LabelEvent = {
  id: '28fest-pool-party-2025',
  name: '28Fest',
  edition: 'Pool Party',
  date: '2025-04-17',
  venue: 'Terraza As de Oro',
  address: 'Avenida Tesoro',
  image: null,
}

export const events: LabelEvent[] = [
  {
    id: 'next-28fest',
    name: '28Fest',
    edition: null,
    date: null,
    venue: null,
    image: null,
    infoUrl: brand.instagram,
  },
  halloweenEvent,
  poolPartyEvent,
]

/** Dates in the supplied flyers are calendar dates in Mexico City. */
export function getEventStatus(event: LabelEvent, now = new Date()): EventStatus {
  if (!event.date) return 'por anunciar'
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Mexico_City', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now)
  return event.date < today ? 'realizado' : 'próximo'
}

export function formatEventDate(date: string): string {
  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${date}T12:00:00Z`)).replaceAll('.', '')
}

export const gallery: GalleryImage[] = [
  {
    id: 'collective-original',
    src: assetUrl('images/collective-1220.webp'),
    thumbnail: assetUrl('images/collective-700.webp'),
    thumbnailWidth: 700,
    alt: 'El colectivo reunido con sudaderas y gorras de 28 Gramos Records',
    caption: 'LA CLICA. SIN POSE.',
    width: 1220,
    height: 1224,
  },
  {
    id: 'portrait-original',
    src: assetUrl('images/portrait-1220.webp'),
    thumbnail: assetUrl('images/portrait-700.webp'),
    thumbnailWidth: 700,
    alt: 'Retrato con gorra negra y sudadera del logotipo gótico de 28 Gramos',
    caption: 'EL CÓDIGO SE PORTA.',
    width: 1220,
    height: 1214,
  },
  ...newCollectivePhotos,
]
