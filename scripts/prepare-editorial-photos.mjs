import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Uso: node scripts/prepare-editorial-photos.mjs <directorio-de-fotos>')
const output = 'public/images/editorial'
await fs.mkdir(output, { recursive: true })
const shots = [
  ['crew-monochrome', '111813', 'Grupo del colectivo con prendas de 28 Gramos y paliacates en blanco y negro', 'LOS MISMOS COLORES.', 'collective', 'wide', 700],
  ['crew-red', '111830', 'La clica reunida con playeras y accesorios de 28 Gramos bajo luz roja', 'LA CLICA, COMPLETA.', 'collective', 'wide', 700],
  ['moto', '111849', 'Dos personas sobre una motocicleta, una con playera negra del parche amarillo 28', 'EL SELLO RUEDA.', 'merch', 'wide', 400],
  ['pendant', '111839', 'Primer plano de un dije de 28 Gramos con cadenas y una chamarra estampada en blanco y negro', 'EL 28, AL CUELLO.', 'merch', 'detail', 400],
]
const prepared = { collective: [], merch: [] }
let bytes = 0
for (const [id, file, alt, caption, section, layout, thumbnailWidth] of shots) {
  const original = path.join(source, `Captura de pantalla 2026-11-13 ${file}.png`)
  const full = await sharp(original).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 85 }).toFile(`${output}/${id}.webp`)
  const thumbnail = await sharp(original).resize({ width: thumbnailWidth, withoutEnlargement: true }).webp({ quality: 81 }).toFile(`${output}/${id}-${thumbnailWidth}.webp`)
  bytes += full.size + thumbnail.size
  prepared[section].push({ id, alt, caption, layout, width: full.width, height: full.height, thumbnailWidth })
}
const map = `.map(photo => ({ ...photo, src: assetUrl(\`images/editorial/\${photo.id}.webp\`), thumbnail: assetUrl(\`images/editorial/\${photo.id}-\${photo.thumbnailWidth}.webp\`) }))`
await fs.writeFile('src/data/editorialPhotos.ts', `import { assetUrl } from '../lib/assets'\n\n// Photographs supplied by the brand. Rebuild with scripts/prepare-editorial-photos.mjs.\nexport const newCollectivePhotos = ${JSON.stringify(prepared.collective, null, 2)}${map}\n\nexport const newMerchPhotos = ${JSON.stringify(prepared.merch, null, 2)}${map}\n`)
console.log(JSON.stringify({ photos: shots.length, webpBytes: bytes }))
