import fs from 'node:fs/promises'
import sharp from 'sharp'

const source = process.argv[2]
const id = process.argv[3] ?? 'mcchakker'
if (!source || !/^[a-z0-9-]+$/.test(id)) throw new Error('Uso: node scripts/prepare-collaborator.mjs <imagen-de-perfil> [identificador]')
await fs.mkdir('public/images/collaborators', { recursive: true })
// Keep the supplied image intact; portrait layouts are framed in CSS.
const image = await sharp(source).webp({ quality: 90 }).toFile(`public/images/collaborators/${id}-profile.webp`)
console.log(JSON.stringify({ width: image.width, height: image.height, bytes: image.size }))
