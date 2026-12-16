export function getProductPrice(product, variant) {
  return variant.price === undefined ? product.price : variant.price
}

export function getProductSize(product, variant) {
  return variant.size === undefined ? product.size : variant.size
}

export function formatPrice(price) {
  return price == null ? 'S/. NN' : `S/. ${price}`
}

export function formatSize(size) {
  return size == null ? 'NN cm' : `${size} cm`
}
