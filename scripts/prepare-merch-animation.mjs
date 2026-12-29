import fs from 'node:fs/promises'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Uso: node scripts/prepare-merch-animation.mjs <archivo.gif>')
const output = 'public/images/merch'
await fs.mkdir(output, { recursive: true })
const metadata = await sharp(source, { animated: true }).metadata()
const full = await sharp(source, { animated: true }).webp({ quality: 74, effort: 4 }).toFile(`${output}/lookbook-motion.webp`)
const thumbnail = await sharp(source, { animated: true }).resize({ width: 400, withoutEnlargement: true }).webp({ quality: 72, effort: 4 }).toFile(`${output}/lookbook-motion-400.webp`)
const poster = await sharp(source).webp({ quality: 83 }).toFile(`${output}/lookbook-motion-poster.webp`)
const asset = {
  alt: 'Dos modelos muestran playeras y sudaderas negras de 28 Gramos',
  width: metadata.width,
  height: metadata.pageHeight ?? metadata.height,
}
await fs.writeFile('src/data/merchAnimation.ts', `import { assetUrl } from '../lib/assets'\n\n// Animation supplied by the brand. Rebuild with scripts/prepare-merch-animation.mjs.\nexport const merchAnimation = {\n  ...${JSON.stringify(asset, null, 2)},\n  src: assetUrl('images/merch/lookbook-motion.webp'),\n  thumbnail: assetUrl('images/merch/lookbook-motion-400.webp'),\n  poster: assetUrl('images/merch/lookbook-motion-poster.webp'),\n}\n`)
console.log(JSON.stringify({ frames: metadata.pages, durationMs: metadata.delay.reduce((sum, delay) => sum + delay, 0), webpBytes: full.size + thumbnail.size + poster.size }))
