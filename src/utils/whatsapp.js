import { store } from '../data/store.js'
import { formatPrice, formatSize, getProductPrice, getProductSize } from './productDetails.js'

export function createProductInquiryUrl(product, variant, origin) {
  const phoneNumber = store.whatsappNumber.replace(/\D/g, '')
  const imageUrl = new URL(variant.image, origin).href
  const message = [
    'Hola, quisiera consultar sobre este peluche:',
    `Producto: ${product.name}`,
    `Variante: ${variant.label}`,
    `Precio: ${formatPrice(getProductPrice(product, variant))}`,
    `Tamaño: ${formatSize(getProductSize(product, variant))}`,
    `Imagen: ${imageUrl}`,
  ].join('\n')

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}
