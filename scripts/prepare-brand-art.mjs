import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Uso: node scripts/prepare-brand-art.mjs <directorio-de-logos>')
const output = 'public/images/brand-art'
await fs.mkdir(output, { recursive: true })
const artworks = [
  ['pink-records', 'WhatsApp Image 2026-06-27 at 1.44.00 PM.jpeg', 1000],
  ['cat-records', 'WhatsApp Image 2026-06-28 at 1.43.33 PM.jpeg', 900],
  ['monogram-clean', '28GR Clean.png', 1800],
  ['monogram-outline', '28GR.png', 1800],
  ['hello-sticker', 'IMG_3168.PNG', 400],
  ['drawing-board', 'IMG_3169.PNG', 760],
  ['star-patch', 'IMG_3170.PNG', 300],
  ['wanted-sticker', 'IMG_3171.PNG', 700],
  ['red-records', 'IMG_3172.PNG', 900],
  ['bubble-dark', 'IMG_3177.PNG', 1200],
  ['bubble-light', 'IMG_3178.PNG', 1200],
  ['graffiti-frame', 'IMG_3183.PNG', 900],
  ['clique-records', 'IMG_3184.PNG', 1100],
]
let bytes = 0
for (const [id, file, width] of artworks) {
  const image = await sharp(path.join(source, file)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 88, alphaQuality: 100 }).toFile(`${output}/${id}.webp`)
  bytes += image.size
}
console.log(JSON.stringify({ artworks: artworks.length, webpBytes: bytes }))
