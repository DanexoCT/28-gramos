import fs from 'node:fs/promises'
import sharp from 'sharp'

const source = process.argv[2]
if (!source) throw new Error('Uso: node scripts/prepare-merch-background.mjs <fondo-de-concreto>')
await fs.mkdir('public/images/merch', { recursive: true })
const full = await sharp(source).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 83, effort: 6 }).toFile('public/images/merch/concrete-graffiti.webp')
const mobile = await sharp(source).rotate().resize({ width: 800, withoutEnlargement: true }).webp({ quality: 80, effort: 6 }).toFile('public/images/merch/concrete-graffiti-800.webp')
console.log(JSON.stringify({ fullBytes: full.size, mobileBytes: mobile.size, width: full.width, height: full.height }))
