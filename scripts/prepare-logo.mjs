import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const original = path.resolve('public/images/logo.png')
const source = path.resolve(process.argv[2] ?? original)
await fs.mkdir(path.dirname(original), { recursive: true })
if (source !== original) await fs.copyFile(source, original)

// Keep the supplied PNG intact; serve a smaller lossless image with its alpha channel.
const logo = await sharp(original)
  .rotate()
  .resize({ width: 768, withoutEnlargement: true })
  .webp({ lossless: true, effort: 6 })
  .toFile('public/images/logo.webp')

await sharp(original)
  .rotate()
  .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png({ compressionLevel: 9 })
  .toFile('public/favicon.png')

console.log(JSON.stringify({ width: logo.width, height: logo.height, bytes: logo.size, original }))
