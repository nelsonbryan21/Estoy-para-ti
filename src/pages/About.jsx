import { Heart, Sparkles } from 'lucide-react'

function About() {
  return (
    <div className="about-page">
      <section className="page-banner about-banner">
        <div className="page-banner-copy">
          <span className="eyebrow"><Heart size={14} /> Un espacio hecho con cariño</span>
          <h1>DIOS ESTÁ CUANDO<br /><em>CUIDAMOS DEL OTRO</em></h1>
        </div>
        <div className="about-banner-image">
          <img src="/images/peluches/oveja01.jpeg" alt="Ovejita suave de nuestra colección" />
          <span className="about-sticker"><Sparkles size={16} /> suavecito<br />y especial</span>
        </div>
      </section>
      <section className="section about-story">
        <div className="about-story-copy">
          <span className="eyebrow">Nuestra esencia</span>
          <h2>¿Quiénes somos?</h2>
          <p>Somos Aquí estoy, una marca que nace de una idea sencilla, pero llena de significado: todos necesitamos sentirnos queridos, acompañados y recordados.</p>
          <p>Creemos en el poder de los pequeños gestos, en una sonrisa inesperada, en un abrazo que llega en el momento indicado y en esos detalles que, sin decir demasiado, pueden cambiar el día de alguien.</p>
          <p>Nacimos para convertir los regalos en una forma de expresar emociones.</p>
          <p>Ofrecemos peluches cuidadosamente seleccionados por su encanto, suavidad y calidad, además de detalles especiales que hacen de cada regalo una experiencia única.</p>
          <p>Pero nuestra esencia va mucho más allá de los productos que ofrecemos.</p>
          <p>Queremos ayudarte a decir aquello que a veces cuesta expresar:</p>
          <ul>
            <li>Cuando quieres decirle a alguien cuánto lo quieres.</li>
            <li>Cuando deseas acompañarlo en un momento difícil.</li>
            <li>Cuando necesitas regalarle ánimo y esperanza.</li>
            <li>Cuando quieres celebrar una alegría o un logro.</li>
            <li>Cuando simplemente deseas recordarle que es importante para ti.</li>
          </ul>
          <p>Queremos que cada persona que encuentre un regalo en Aquí estoy descubra una manera especial de transmitir sus sentimientos.</p>
          <p>Nuestra esencia es estar presentes a través de los detalles.</p>
          <p className="about-story-ending">Porque un regalo puede ser pequeño, pero representa un sentimiento gigante.</p>
        </div>
      </section>
    </div>
  )
}

export default About
