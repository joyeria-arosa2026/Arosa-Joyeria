import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Arosa logo representation
  const logo = (
    <Link to="/" className="header-logo" onClick={() => setIsMenuOpen(false)}>
      AROSA
    </Link>
  );

  return (
    <header className="header">
      <div className="container header-container">
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        <div className="header-left">
          {logo}
          <nav className="desktop-nav">
            <Link to="/">Inicio</Link>
            <Link to="/#collections">Colecciones</Link>
            <Link to="/#novedades">Novedades</Link>
            <Link to="/about">Nosotros</Link>
            <Link to="/faq">Preguntas Frecuentes</Link>
            <Link to="#contacto">Contacto</Link>
          </nav>
        </div>

        <div className="header-center mobile-only">
          {logo}
        </div>

        <div className="header-right">
          <button className="icon-btn" aria-label="Search">
            <Search size={20} />
          </button>
          <button className="icon-btn cart-btn" aria-label="Cart">
            <ShoppingBag size={20} />
            <span className="cart-count">0</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Inicio</Link>
          <Link to="/#collections" onClick={() => setIsMenuOpen(false)}>Colecciones</Link>
          <Link to="/#novedades" onClick={() => setIsMenuOpen(false)}>Novedades</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>Nosotros</Link>
          <Link to="/faq" onClick={() => setIsMenuOpen(false)}>Preguntas Frecuentes</Link>
          <Link to="#contacto" onClick={() => setIsMenuOpen(false)}>Contacto</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
