import { ArrowLeft, Heart, SlidersHorizontal } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid.jsx'
import { categories } from '../data/categories.js'
import { products } from '../data/products.js'

function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('categoria') ?? 'todos'
  const visibleProducts = activeCategory === 'todos'
    ? products
    : products.filter((product) => product.categoryId === activeCategory)
  const activeCategoryName = categories.find((category) => category.id === activeCategory)?.name

  return (
    <div className="gallery-page">
      <section className="page-banner gallery-banner">
        <div className="page-banner-copy">
          <Link className="back-link" to="/"><ArrowLeft size={15} /> Volver al inicio</Link>
          <span className="eyebrow"><Heart size={14} /> La colección completa</span>
          <h1>Una galería llena<br /><em>de ternura.</em></h1>
          <p>Explora nuestros peluches, encuentra tu favorito y elige el diseño que más te guste.</p>
        </div>
        <div className="gallery-banner-image">
          <img src="/images/peluches/conejo01.jpeg" alt="Conejito de peluche con vestido rosa" />
          <span>elige tu<br />favorito ♡</span>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="gallery-title-row">
          <div>
            <span className="eyebrow">Hechos para acompañarte</span>
            <h2>{activeCategory === 'todos' ? 'Todos nuestros peluches' : activeCategoryName}</h2>
            <p className="section-subtitle">
              {visibleProducts.length} {visibleProducts.length === 1 ? 'modelo' : 'modelos'} para enamorarte
              {activeCategoryName ? ` en ${activeCategoryName.toLowerCase()}` : ''}
            </p>
          </div>
          <span className="result-count"><SlidersHorizontal size={15} /> {visibleProducts.length} productos</span>
        </div>
        <div className="filter-list" aria-label="Filtrar por categoría">
          <button
            type="button"
            className={`filter-chip${activeCategory === 'todos' ? ' is-active' : ''}`}
            onClick={() => setSearchParams({})}
            aria-pressed={activeCategory === 'todos'}
          >
            Todos
          </button>
          {categories.map((category) => (
            <button
              type="button"
              key={category.id}
              className={`filter-chip${activeCategory === category.id ? ' is-active' : ''}`}
              onClick={() => setSearchParams({ categoria: category.id })}
              aria-pressed={activeCategory === category.id}
            >
              {category.name}
            </button>
          ))}
        </div>
        <ProductGrid products={visibleProducts} categories={categories} />
      </section>
    </div>
  )
}

export default Gallery
