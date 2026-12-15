import { Heart, Sparkles, Star } from 'lucide-react'
import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="about-page">
      <section className="page-banner about-banner">
        <div className="page-banner-copy">
          <span className="eyebrow"><Heart size={14} /> Un espacio hecho con cariño</span>
          <h1>La ternura también<br /><em>se comparte.</em></h1>
          <p>En Estoy aquí para ti creemos que un peluche puede convertir un día cualquiera en un recuerdo bonito.</p>
        </div>
        <div className="about-banner-image">
          <img src="/images/peluches/oveja01.jpeg" alt="Ovejita suave de nuestra colección" />
          <span className="about-sticker"><Sparkles size={16} /> suavecito<br />y especial</span>
        </div>
      </section>
      <section className="section about-story">
        <div className="about-story-image">
          <img src="/images/peluches/muñequita01.jpeg" alt="Muñequita de peluche con vestido verde" loading="lazy" />
        </div>
        <div className="about-story-copy">
          <span className="eyebrow">Nuestra pequeña historia</span>
          <h2>Un amigo suave para cada historia.</h2>
          <p>Esta tienda nace de algo sencillo: compartir la alegría de encontrar un peluche que se siente como un abrazo. Cada uno de nuestros amigos tiene su propia personalidad y está listo para acompañar nuevas aventuras.</p>
          <p>Nos encanta que puedas elegir entre distintos animalitos, personajes y colores. Por eso, cuando un diseño tiene varias versiones, puedes descubrirlas directamente en la galería.</p>
          <Link className="button button-primary" to="/galeria">Conocer los peluches <Heart size={16} /></Link>
        </div>
      </section>
      <section className="about-values">
        <div className="about-value">
          <span><Heart size={20} /></span>
          <h3>Mucho cariño</h3>
          <p>Una colección elegida pensando en regalar sonrisas.</p>
        </div>
        <div className="about-value">
          <span><Sparkles size={20} /></span>
          <h3>Suaves y especiales</h3>
          <p>Diseños tiernos con detalles que los hacen únicos.</p>
        </div>
        <div className="about-value">
          <span><Star size={20} /></span>
          <h3>Para todos</h3>
          <p>Un compañero ideal para grandes y pequeños.</p>
        </div>
      </section>
    </div>
  )
}

export default About
