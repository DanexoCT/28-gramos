import { assetUrl } from '../lib/assets'

// Product photography and existing transparent cutouts supplied by the brand.
export const merchProducts = [
  { id: 'cat', name: 'Gato Records', color: 'Blanca', angle: '-5deg', offset: '8px', alt: 'Playera blanca con un gato negro y la firma Records en rojo' },
  { id: 'gothic', name: 'Gótica 28', color: 'Negra', angle: '3deg', offset: '-6px', alt: 'Playera negra con el 28 y Gramos en letras góticas blancas y Records en rojo' },
  { id: 'star', name: '28 Estrella', color: 'Negra', angle: '-3deg', offset: '6px', alt: 'Playera negra con un recuadro amarillo, el número 28 y una estrella blanca' },
  { id: 'records', name: 'Records Fucsia', color: 'Negra', angle: '4deg', offset: '-4px', alt: 'Playera negra con 28 Gramos en blanco y la firma Records en fucsia' },
].map(product => ({
  ...product,
  caption: `${product.name} · ${product.color}`,
  src: assetUrl(`images/merch/products/${product.id}.webp`),
  thumbnail: assetUrl(`images/merch/products/${product.id}-400.webp`),
  width: 784,
  height: 684,
}))
