import fs from 'node:fs/promises'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Uso: node scripts/prepare-collaborator.mjs <captura-de-McChakker>')
await fs.mkdir('public/images/collaborators', { recursive: true })
// Keep the supplied screenshot intact; the profile avatar is framed in CSS.
const image = await sharp(source).webp({ quality: 90 }).toFile('public/images/collaborators/mcchakker-profile.webp')
console.log(JSON.stringify({ width: image.width, height: image.height, bytes: image.size }))
