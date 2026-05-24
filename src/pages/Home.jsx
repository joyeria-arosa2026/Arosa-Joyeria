import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Gift, Truck, Sparkles } from 'lucide-react';
import './Home.css';

// Placeholder data for featured products
const featuredProducts = [
  { id: 1, name: 'Collar Lumière', price: 'S/ 89.00', image: 'https://images.unsplash.com/photo-1599643478514-4a1101859efc?auto=format&fit=crop&q=80&w=600' },
  { id: 2, name: 'Pulsera Eterna', price: 'S/ 69.00', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600' },
  { id: 3, name: 'Set Minimalista', price: 'S/ 139.00', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600' },
  { id: 4, name: 'Collar Arosa', price: 'S/ 95.00', image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=600' },
];

const Home = () => {
  return (
    <div className="home fadeIn">
      
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content text-center">
          <h1 className="hero-title">Pequeños detalles que te hacen sentir especial</h1>
          <p className="hero-subtitle">
            Joyas delicadas de acero inoxidable con apariencia premium, inspiradas en la elegancia de Suiza.
          </p>
          <Link to="#collections" className="btn-primary">Descubrir Colecciones</Link>
        </div>
        <div className="hero-image-overlay"></div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="collections section-padding">
        <div className="container text-center">
          <h2 className="section-title">Nuestras Colecciones</h2>
          <div className="collections-grid">
            <Link to="/category/collares" className="collection-card">
              <div className="collection-img-wrap">
                <img src="https://images.unsplash.com/photo-1599643478514-4a1101859efc?auto=format&fit=crop&q=80&w=600" alt="Collares" />
              </div>
              <h3>Collares</h3>
            </Link>
            <Link to="/category/pulseras" className="collection-card">
              <div className="collection-img-wrap">
                <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600" alt="Pulseras" />
              </div>
              <h3>Pulseras</h3>
            </Link>
            <div className="collection-card disabled">
              <div className="collection-img-wrap">
                <img src="https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=600" alt="Anillos" />
                <span className="badge">Próximamente</span>
              </div>
              <h3>Anillos</h3>
            </div>
            <div className="collection-card disabled">
              <div className="collection-img-wrap">
                <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600" alt="Aretes" />
                <span className="badge">Próximamente</span>
              </div>
              <h3>Aretes</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Features - Why Choose Arosa */}
      <section className="features section-padding bg-light">
        <div className="container">
          <h2 className="section-title text-center">Por qué elegir Arosa</h2>
          <div className="features-grid">
            <div className="feature-item">
              <ShieldCheck size={40} className="feature-icon" />
              <h4>Acero Inoxidable</h4>
              <p>Resistentes al uso diario para que te acompañen siempre.</p>
            </div>
            <div className="feature-item">
              <Sparkles size={40} className="feature-icon" />
              <h4>Diseños Delicados</h4>
              <p>Estilo elegante y minimalista que eleva tu look sin esfuerzo.</p>
            </div>
            <div className="feature-item">
              <Gift size={40} className="feature-icon" />
              <h4>Ideal para Regalo</h4>
              <p>Empaque premium que hace sentir especial a quien lo recibe.</p>
            </div>
            <div className="feature-item">
              <Truck size={40} className="feature-icon" />
              <h4>Envíos a todo el Perú</h4>
              <p>Llegamos a tu puerta de forma segura y rápida.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="novedades" className="featured-products section-padding">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Novedades</h2>
            <Link to="#collections" className="view-all-link">
              Ver todo <ArrowRight size={16} />
            </Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <Link to={`/product/${product.id}`} className="product-img-wrap">
                  <img src={product.image} alt={product.name} />
                  <button className="add-to-cart-btn btn-primary">Comprar Ahora</button>
                </Link>
                <div className="product-info">
                  <h3 className="product-name">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <p className="product-price">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="faq-preview section-padding bg-light">
        <div className="container">
          <div className="faq-preview-content">
            <div className="faq-text">
              <h2>¿Tienes alguna duda?</h2>
              <p>Estamos aquí para ayudarte a elegir la joya perfecta y que tu experiencia sea increíble.</p>
              <Link to="/faq" className="btn-outline mt-sm">Ver Preguntas Frecuentes</Link>
            </div>
            <div className="faq-illustration">
              <img src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=600" alt="Joyería Arosa" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
