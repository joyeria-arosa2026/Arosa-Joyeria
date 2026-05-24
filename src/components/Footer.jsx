import { Link } from 'react-router-dom';
import { MapPin, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        <div className="footer-col">
          <h3 className="footer-logo">AROSA</h3>
          <p className="footer-desc">
            Joyas delicadas que elevan tu estilo y te hacen sentir especial. Inspirado en la elegancia de Suiza, diseñado para ti.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="TikTok">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Enlaces Rápidos</h4>
          <ul className="footer-links">
            <li><Link to="/#collections">Colecciones</Link></li>
            <li><Link to="/about">Nuestra Historia</Link></li>
            <li><Link to="/faq">Preguntas Frecuentes</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Atención al Cliente</h4>
          <ul className="footer-links">
            <li><Link to="/shipping-policy">Política de Envíos</Link></li>
            <li><Link to="/return-policy">Cambios y Devoluciones</Link></li>
            <li><Link to="#contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-title">Contacto</h4>
          <ul className="footer-contact">
            <li><MapPin size={16} /> Lima, Perú</li>
            <li><Mail size={16} /> hola@arosajoyas.pe</li>
            <li>Envíos a todo el Perú</li>
          </ul>
        </div>

      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Arosa Joyería. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
