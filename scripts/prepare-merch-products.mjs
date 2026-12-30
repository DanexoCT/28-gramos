import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Uso: node scripts/prepare-merch-products.mjs <directorio-de-playeras>')
const output = 'public/images/merch/products'
await fs.mkdir(output, { recursive: true })

// The supplied PNGs already contain alpha cutouts. Crop only their empty margins;
// keep the garment, artwork and existing transparency from the original files.
const products = [
  ['cat', 'Gemini_Generated_Image_2b5ea3212adb42ee.png'],
  ['gothic', 'Gemini_Generated_Image_002f591a719c419f.png'],
  ['star', 'Gemini_Generated_Image_2d2bc10296020b62.png'],
  ['records', 'Gemini_Generated_Image_028d9e02c9325d3d.png'],
]
let bytes = 0
for (const [id, file] of products) {
  const original = path.join(source, file)
  const metadata = await sharp(original).metadata()
  if (!metadata.hasAlpha || metadata.width !== 864 || metadata.height !== 1152) throw new Error(`Revisar transparencia o encuadre: ${file}`)
  const garment = sharp(original).extract({ left: 40, top: 236, width: 784, height: 684 })
  const full = await garment.clone().webp({ quality: 88, alphaQuality: 100, effort: 6 }).toFile(`${output}/${id}.webp`)
  const thumbnail = await garment.clone().resize({ width: 400 }).webp({ quality: 85, alphaQuality: 100, effort: 6 }).toFile(`${output}/${id}-400.webp`)
  bytes += full.size + thumbnail.size
}
console.log(JSON.stringify({ products: products.length, webpBytes: bytes }))
