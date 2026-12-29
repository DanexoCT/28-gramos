import { assetUrl } from '../lib/assets'

// Photographs supplied by the brand. Rebuild with scripts/prepare-editorial-photos.mjs.
export const newCollectivePhotos = [
  {
    "id": "crew-monochrome",
    "alt": "Grupo del colectivo con prendas de 28 Gramos y paliacates en blanco y negro",
    "caption": "LOS MISMOS COLORES.",
    "layout": "wide",
    "width": 1450,
    "height": 976,
    "thumbnailWidth": 700
  },
  {
    "id": "crew-red",
    "alt": "La clica reunida con playeras y accesorios de 28 Gramos bajo luz roja",
    "caption": "LA CLICA, COMPLETA.",
    "layout": "wide",
    "width": 1376,
    "height": 970,
    "thumbnailWidth": 700
  }
].map(photo => ({ ...photo, src: assetUrl(`images/editorial/${photo.id}.webp`), thumbnail: assetUrl(`images/editorial/${photo.id}-${photo.thumbnailWidth}.webp`) }))

export const newMerchPhotos = [
  {
    "id": "moto",
    "alt": "Dos personas sobre una motocicleta, una con playera negra del parche amarillo 28",
    "caption": "EL SELLO RUEDA.",
    "layout": "wide",
    "width": 1360,
    "height": 950,
    "thumbnailWidth": 400
  },
  {
    "id": "pendant",
    "alt": "Primer plano de un dije de 28 Gramos con cadenas y una chamarra estampada en blanco y negro",
    "caption": "EL 28, AL CUELLO.",
    "layout": "detail",
    "width": 1380,
    "height": 964,
    "thumbnailWidth": 400
  }
].map(photo => ({ ...photo, src: assetUrl(`images/editorial/${photo.id}.webp`), thumbnail: assetUrl(`images/editorial/${photo.id}-${photo.thumbnailWidth}.webp`) }))
