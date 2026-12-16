import { Heart, Images, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { createProductInquiryUrl } from '../utils/whatsapp.js'
import { formatPrice, formatSize, getProductPrice, getProductSize } from '../utils/productDetails.js'

function ProductCard({ product, categoryName, onOpen }) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0])
  const price = getProductPrice(product, selectedVariant)
  const size = getProductSize(product, selectedVariant)

  return (
    <article className="product-card">
      <button
        className="product-image-button"
        type="button"
        onClick={() => onOpen(product, selectedVariant)}
        aria-label={`Ver ${product.name}, ${selectedVariant.label}, en grande`}
      >
        <img className="product-image" src={selectedVariant.image} alt={`${product.name} - ${selectedVariant.label}`} loading="lazy" />
        <span className="image-zoom"><Images size={15} /> Ver detalle</span>
        <span className="product-heart"><Heart size={17} /></span>
      </button>
      <div className="product-info">
        <span className="product-category">{categoryName}</span>
        <h3>{product.name}</h3>
        {product.subtitle && <p className="product-subtitle">{product.subtitle}</p>}
        <div className="product-price"><span>Precio</span> {formatPrice(price)}</div>
        <div className="product-size"><span>Tamaño</span> {formatSize(size)}</div>
        {product.variants.length > 1 && (
          <div className="variant-row" aria-label={`Diseños disponibles para ${product.name}`}>
            <span className="variant-label">{product.variants.length} diseños</span>
            <div className="variant-options">
              {product.variants.map((variant, index) => (
                <button
                  type="button"
                  key={variant.id}
                  className={`variant-option${selectedVariant.id === variant.id ? ' is-selected' : ''}`}
                  onClick={() => setSelectedVariant(variant)}
                  aria-label={`Ver diseño ${variant.label}`}
                  aria-pressed={selectedVariant.id === variant.id}
                >
                  <img src={variant.image} alt="" loading="lazy" />
                  <span className="visually-hidden">{index + 1}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <a
          className="whatsapp-button"
          href={createProductInquiryUrl(product, selectedVariant, window.location.origin)}
          target="_blank"
          rel="noreferrer"
          aria-label={`Consultar ${product.name}, ${selectedVariant.label}, por WhatsApp`}
        >
          <MessageCircle size={16} />
          Consultar por WhatsApp
        </a>
      </div>
    </article>
  )
}

export default ProductCard
