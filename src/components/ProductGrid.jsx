import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from './ProductCard.jsx'
import { formatPrice, formatSize, getProductPrice, getProductSize } from '../utils/productDetails.js'

function ProductModal({ selection, onClose }) {
  const [variantIndex, setVariantIndex] = useState(
    selection.product.variants.findIndex((variant) => variant.id === selection.variant.id),
  )
  const { product } = selection
  const activeVariant = product.variants[variantIndex]

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') {
        setVariantIndex((index) => (index + 1) % product.variants.length)
      }
      if (event.key === 'ArrowLeft') {
        setVariantIndex((index) => (index - 1 + product.variants.length) % product.variants.length)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('modal-open')
    }
  }, [onClose, product.variants.length])

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-product-name">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Cerrar vista"><X size={21} /></button>
        <div className="modal-image-wrap">
          <img src={activeVariant.image} alt={`${product.name} - ${activeVariant.label}`} />
          {product.variants.length > 1 && (
            <>
              <button
                className="modal-arrow modal-arrow-left"
                type="button"
                onClick={() => setVariantIndex((index) => (index - 1 + product.variants.length) % product.variants.length)}
                aria-label="Diseño anterior"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                className="modal-arrow modal-arrow-right"
                type="button"
                onClick={() => setVariantIndex((index) => (index + 1) % product.variants.length)}
                aria-label="Diseño siguiente"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>
        <div className="modal-details">
          <span className="product-category">{activeVariant.label}</span>
          <h2 id="modal-product-name">{product.name}</h2>
          <p>{product.description}</p>
          <strong className="modal-price">{formatPrice(getProductPrice(product, activeVariant))}</strong>
          <span className="modal-size">Tamaño: {formatSize(getProductSize(product, activeVariant))}</span>
          {product.variants.length > 1 && (
            <div className="modal-variants" aria-label="Selecciona un diseño">
              {product.variants.map((variant, index) => (
                <button
                  key={variant.id}
                  type="button"
                  className={`modal-variant${index === variantIndex ? ' is-selected' : ''}`}
                  onClick={() => setVariantIndex(index)}
                  aria-label={`Elegir ${variant.label}`}
                  aria-pressed={index === variantIndex}
                >
                  <img src={variant.image} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

function ProductGrid({ products, categories }) {
  const [selection, setSelection] = useState(null)
  const categoryNames = Object.fromEntries(categories.map((category) => [category.id, category.name]))

  return (
    <>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            categoryName={categoryNames[product.categoryId]}
            onOpen={(selectedProduct, variant) => setSelection({ product: selectedProduct, variant })}
          />
        ))}
      </div>
      {products.length === 0 && (
        <div className="empty-state">
          <span>♡</span>
          <h3>Pronto tendremos más peluchitos</h3>
          <p>Estamos preparando nuevos amigos para ti.</p>
        </div>
      )}
      {selection && <ProductModal selection={selection} onClose={() => setSelection(null)} />}
    </>
  )
}

export default ProductGrid
