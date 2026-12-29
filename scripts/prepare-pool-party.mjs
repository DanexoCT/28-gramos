import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Uso: node scripts/prepare-pool-party.mjs <directorio-de-las-fotos>')
const output = 'public/images/pool-party-2025'
await fs.mkdir(output, { recursive: true })

const shots = [
  ['pool', 'WhatsApp Image 2026-12-28 at 7.10.32 PM.jpeg', 'Asistente en la alberca durante la Pool Party nocturna, con luces azules reflejadas en el agua', 'LA POOL, COMO SE VIVIÓ.', 'POOL PARTY'],
  ['escenario-azul', 'WhatsApp Image 2026-12-28 at 7.10.33 PM (1).jpeg', 'Presentación con micrófono y bailarinas bajo luces azules junto a la alberca', 'EL MICRO AL FRENTE.', 'EN VIVO'],
  ['los-mios', 'WhatsApp Image 2026-12-28 at 7.10.33 PM (2).jpeg', 'Grupo de asistentes reunidos frente al escenario de la Pool Party', 'CON LOS MÍOS.', 'LA CLICA'],
  ['primera-fila', 'WhatsApp Image 2026-12-28 at 7.10.33 PM (3).jpeg', 'Asistentes con lentes y gorras posando juntos durante la fiesta', 'LA CLICA PRESENTE.', 'LA CLICA'],
  ['detalles', 'WhatsApp Image 2026-12-28 at 7.10.33 PM.jpeg', 'Detalle de una charola y accesorios entre asistentes junto a la alberca', 'ENTRE TOMAS.', 'DETALLES'],
  ['escenario-dorado', 'WhatsApp Image 2026-12-28 at 7.10.34 PM.jpeg', 'Presentación en vivo con micrófono entre humo y luces doradas', 'LUZ, HUMO Y BAJO.', 'EN VIVO'],
]

const photos = []
let bytes = 0
for (const [id, filename, alt, caption, category] of shots) {
  const original = path.join(source, filename)
  const full = await sharp(original).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 85 }).toFile(`${output}/${id}.webp`)
  const thumb = await sharp(original).rotate().resize({ width: 400, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${output}/${id}-400.webp`)
  bytes += full.size + thumb.size
  photos.push({ id, alt, caption, category, srcPath: `images/pool-party-2025/${id}.webp`, width: full.width, height: full.height })
}
await fs.writeFile('src/data/poolParty.ts', `import { assetUrl } from '../lib/assets'\n\n// Supplied photographs from the Pool Party of April 17, 2025.\nexport const poolPartyPhotos = ${JSON.stringify(photos, null, 2)}.map(photo => ({\n  ...photo, src: assetUrl(photo.srcPath), thumbnail: assetUrl(photo.srcPath.replace('.webp', '-400.webp')),\n}))\n`)
console.log(JSON.stringify({ photos: photos.length, bytes }))
