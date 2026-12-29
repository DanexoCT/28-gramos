import { assetUrl } from '../lib/assets'

// Name, role and Instagram supplied by the brand. The track is a public credit,
// not an assertion about its production, mixing or mastering credits.
export const collaborators = [
  {
    id: 'mcchakker',
    name: 'McChakker',
    role: 'Productor',
    signature: 'VGPRODS',
    discipline: 'Producción musical',
    handle: '@vgprods',
    instagram: 'https://www.instagram.com/vgprods/',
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
]
