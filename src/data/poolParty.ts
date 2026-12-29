import { assetUrl } from '../lib/assets'

// Supplied photographs from the Pool Party of April 17, 2025.
export const poolPartyPhotos = [
  {
    "id": "pool",
    "alt": "Asistente en la alberca durante la Pool Party nocturna, con luces azules reflejadas en el agua",
    "caption": "LA POOL, COMO SE VIVIÓ.",
    "category": "POOL PARTY",
    "srcPath": "images/pool-party-2025/pool.webp",
    "width": 1170,
    "height": 1147
  },
  {
    "id": "escenario-azul",
    "alt": "Presentación con micrófono y bailarinas bajo luces azules junto a la alberca",
    "caption": "EL MICRO AL FRENTE.",
    "category": "EN VIVO",
    "srcPath": "images/pool-party-2025/escenario-azul.webp",
    "width": 1117,
    "height": 1135
  },
  {
    "id": "los-mios",
    "alt": "Grupo de asistentes reunidos frente al escenario de la Pool Party",
    "caption": "CON LOS MÍOS.",
    "category": "LA CLICA",
    "srcPath": "images/pool-party-2025/los-mios.webp",
    "width": 1170,
    "height": 1136
  },
  {
    "id": "primera-fila",
    "alt": "Asistentes con lentes y gorras posando juntos durante la fiesta",
    "caption": "LA CLICA PRESENTE.",
    "category": "LA CLICA",
    "srcPath": "images/pool-party-2025/primera-fila.webp",
    "width": 1170,
    "height": 1147
  },
  {
    "id": "detalles",
    "alt": "Detalle de una charola y accesorios entre asistentes junto a la alberca",
    "caption": "ENTRE TOMAS.",
    "category": "DETALLES",
    "srcPath": "images/pool-party-2025/detalles.webp",
    "width": 1170,
    "height": 1158
  },
  {
    "id": "escenario-dorado",
    "alt": "Presentación en vivo con micrófono entre humo y luces doradas",
    "caption": "LUZ, HUMO Y BAJO.",
    "category": "EN VIVO",
    "srcPath": "images/pool-party-2025/escenario-dorado.webp",
    "width": 1170,
    "height": 1161
  }
].map(photo => ({
  ...photo, src: assetUrl(photo.srcPath), thumbnail: assetUrl(photo.srcPath.replace('.webp', '-400.webp')),
}))
