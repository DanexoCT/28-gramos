import { assetUrl } from '../lib/assets'

// Product photography and existing transparent cutouts supplied by the brand.
export const merchProducts = [
  { id: 'cat', name: 'Gato Records', color: 'Blanca', fit: 'Regular', angle: '-5deg', offset: '8px', alt: 'Playera blanca con un gato negro y la firma Records en rojo' },
  { id: 'gothic', name: 'Clasic 28', color: 'Negra', fit: 'Oversize', angle: '3deg', offset: '-6px', alt: 'Playera negra con el 28 y Gramos en letras góticas blancas y Records en rojo' },
  { id: 'star', name: '28 Rockstar', color: 'Negra', fit: 'Regular', angle: '-3deg', offset: '6px', alt: 'Playera negra con un recuadro amarillo, el número 28 y una estrella blanca' },
  { id: 'records', name: '28 Vice City', color: 'Negra', fit: 'Oversize', angle: '4deg', offset: '-4px', alt: 'Playera negra con 28 Gramos en blanco y la firma Records en fucsia' },
].map(product => ({
  ...product,
  caption: `${product.name} · ${product.color} · Corte ${product.fit.toLowerCase()}`,
  src: assetUrl(`images/merch/products/${product.id}.webp`),
  thumbnail: assetUrl(`images/merch/products/${product.id}-400.webp`),
  width: 784,
  height: 684,
}))
