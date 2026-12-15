import { store } from '../data/store.js'

export function createProductInquiryUrl(product, variant, origin) {
  const phoneNumber = store.whatsappNumber.replace(/\D/g, '')
  const imageUrl = new URL(variant.image, origin).href
  const message = [
    'Hola, quisiera consultar sobre este peluche:',
    `Producto: ${product.name}`,
    `Variante: ${variant.label}`,
    `Precio: $${product.price.toFixed(2)}`,
    `Imagen: ${imageUrl}`,
  ].join('\n')

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
}
