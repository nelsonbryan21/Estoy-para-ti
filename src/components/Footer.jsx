import { Heart, Camera, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer" id="contacto">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand footer-logo" to="/">
            <img className="brand-logo" src="/logo2.jpg" alt="Estoy aquí para ti" />
          </Link>
          <p>Un poquito de ternura para acompañarte todos los días.</p>
        </div>
        <div className="footer-links">
          <h2>Descubre</h2>
          <Link to="/galeria">Nuestra galería</Link>
          <Link to="/nosotros">Nuestra historia</Link>
        </div>
        <div className="footer-social">
          <h2>Sigamos en contacto</h2>
          <p>Encuéntranos en tus redes favoritas</p>
          <div className="social-links">
            <a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer"><Camera size={18} /></a>
            <a href="https://www.facebook.com/" aria-label="Facebook" target="_blank" rel="noreferrer"><UsersRound size={18} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Estoy aquí para ti. Todos los derechos reservados.</span>
        <span>Hecho con <Heart size={13} fill="currentColor" /> y mucho cariño</span>
      </div>
    </footer>
  )
}

export default Footer
