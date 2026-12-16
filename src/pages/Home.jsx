import { ArrowDown, ArrowRight, Heart, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid.jsx'
import { categories } from '../data/categories.js'
import { products } from '../data/products.js'

function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow"><Sparkles size={15} /> Los actos demuestran sentimientos</span>
          <h1>Un detalle que dice mucho,<br /><em>un cariño que siempre está.</em></h1>
          <p>Porque hay momentos en los que queremos abrazar, acompañar, agradecer, sorprender o simplemente estar... con aquella personita a quien queremos o estimamos.</p>
          <div className="hero-actions">
            <Link to="/galeria" className="button button-primary">Explorar galería <ArrowRight size={17} /></Link>
            <a href="#categorias" className="button button-text">Conocer colecciones <ArrowDown size={16} /></a>
          </div>
          <div className="hero-note"><span className="note-hearts">♡ ♡ ♡</span><span>Un detalle tierno para cada ocasión</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-image-frame">
            <img src="/logo.jpeg" alt="Logo de Estoy aquí para ti" fetchPriority="high" />
          </div>
          <div className="hero-sticker"><Heart size={16} fill="currentColor" /><span>Aquí estoy</span></div>
          <span className="hero-sparkle sparkle-one">✳</span>
          <span className="hero-sparkle sparkle-two">✦</span>
        </div>
        <span className="hero-backdrop-shape" aria-hidden="true" />
      </section>

      <section className="section categories-section" id="categorias">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Un mundo para descubrir</span>
            <h2>¿Qué te gustaría expresar?</h2>
            <p className="section-subtitle">Con nuestros peluches bellos, de calidad, antialérgicos, con un encanto especial.</p>
          </div>
          <Link className="text-link" to="/galeria">Ver todos <ArrowRight size={16} /></Link>
        </div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <Link
              className={`category-card category-tone-${index + 1}`}
              to={`/galeria?categoria=${category.id}`}
              key={category.id}
            >
              <span className="category-image"><img src={category.image} alt="" loading="lazy" /></span>
              <span className="category-copy">
                <strong>{category.name}</strong>
                <span>{category.description}</span>
              </span>
              <span className="category-arrow"><ArrowRight size={17} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section favorites-section" id="favoritos">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Con mucho amor</span>
            <h2>Amigos que te esperan</h2>
            <p className="section-subtitle">Conoce algunos de los favoritos de nuestra colección.</p>
          </div>
          <Link className="text-link" to="/galeria">Toda la colección <ArrowRight size={16} /></Link>
        </div>
        <ProductGrid products={products.slice(0, 4)} categories={categories} />
      </section>

      <section className="soft-cta">
        <span className="soft-cta-icon"><Heart size={23} fill="currentColor" /></span>
        <div>
          <span className="eyebrow">Tu próximo compañero está aquí</span>
          <h2>Un poquito de ternura cambia el día.</h2>
        </div>
        <Link to="/galeria" className="button button-light">Ver la colección <ArrowRight size={17} /></Link>
      </section>
    </>
  )
}

export default Home
