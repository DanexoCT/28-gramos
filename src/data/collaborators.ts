import { assetUrl } from '../lib/assets'

interface Collaborator {
  id: string
  name: string
  role: string
  signature: string
  discipline: string
  handle: string
  instagram: string
  instagramCta: string
  description: string
  portrait: string
  portraitLayout: 'photo' | 'poster' | 'spotify-screenshot'
  portraitAlt: string
  portraitWidth: number
  portraitHeight: number
  featuredTrack?: { title: string; artists: string; url: string }
  liveHighlight?: { title: string; description: string }
}

// Name, role and Instagram supplied by the brand. The track is a public credit,
// not an assertion about its production, mixing or mastering credits.
export const collaborators: Collaborator[] = [
  {
    id: 'mcchakker',
    name: 'McChakker',
    role: 'Productor',
    signature: 'VGPRODS',
    discipline: 'Producción musical',
    handle: '@vgprods',
    instagram: 'https://www.instagram.com/vgprods/',
    instagramCta: 'Conecta con @vgprods',
    description: 'Producción musical con firma propia. Conoce su trabajo y conecta con él.',
    portrait: assetUrl('images/collaborators/mcchakker-profile.webp'),
    portraitLayout: 'spotify-screenshot',
    portraitAlt: 'Retrato de McChakker en la referencia proporcionada',
    portraitWidth: 1654,
    portraitHeight: 1086,
    featuredTrack: {
      title: 'RON AL VASO',
      artists: 'Orlando Doble O, McChakker y Danny BR',
      url: 'https://open.spotify.com/track/3XFGOdu7T7M28LjBvKLuMg',
    },
  },
  {
    id: 'bernah-dorantes',
    name: 'Bernah Dorantes',
    role: 'Música en vivo',
    signature: 'BERNAH',
    discipline: 'Sobre el escenario',
    handle: '@bernahdorantes',
    instagram: 'https://www.instagram.com/bernahdorantes/',
    instagramCta: 'Consulta fechas con Bernah',
    description: 'La guitarra al frente y el ambiente en vivo. Conoce sus presentaciones y conecta con él en Instagram.',
    portrait: assetUrl('images/collaborators/bernah-dorantes-profile.webp?v=2'),
    portraitLayout: 'poster',
    portraitAlt: 'Bernah Dorantes con micrófono en la imagen promocional azul proporcionada',
    portraitWidth: 1280,
    portraitHeight: 1280,
    liveHighlight: {
      title: 'Del escenario a tu evento.',
      description: 'Dale música en vivo a tu próxima fecha. Escríbele por Instagram para consultar sus presentaciones.',
    },
  },
]
