import { assetUrl } from '../lib/assets'

// Animation supplied by the brand. Rebuild with scripts/prepare-merch-animation.mjs.
export const merchAnimation = {
  ...{
  "alt": "Dos modelos muestran playeras y sudaderas negras de 28 Gramos",
  "width": 800,
  "height": 453
},
  src: assetUrl('images/merch/lookbook-motion.webp'),
  thumbnail: assetUrl('images/merch/lookbook-motion-400.webp'),
  poster: assetUrl('images/merch/lookbook-motion-poster.webp'),
}
