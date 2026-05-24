import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, Heart } from 'lucide-react';
import './Product.css';

const Product = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  // Mock data simulation based on id, but using a generic one for simplicity
  const productData = {
    name: "Collar Lumière",
    price: "S/ 89.00",
    description: "Una pieza delicada que captura la luz con cada movimiento. Diseñada para ser ese detalle sutil que completa tu look diario, haciéndote sentir especial sin esfuerzo.",
    material: "Acero inoxidable con baño de oro 18k",
    measurements: "40cm + 5cm de extensión",
    images: [
      "https://images.unsplash.com/photo-1599643478514-4a1101859efc?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800"
    ]
  };

  const [activeImage, setActiveImage] = useState(productData.images[0]);

  return (
    <div className="product-page bg-light fadeIn">
      <div className="container product-container section-padding">
        
        {/* Gallery */}
        <div className="product-gallery">
          <div className="main-image">
            <img src={activeImage} alt={productData.name} />
          </div>
          <div className="thumbnail-list">
            {productData.images.map((img, index) => (
              <button 
                key={index} 
                className={`thumb-btn ${activeImage === img ? 'active' : ''}`}
                onClick={() => setActiveImage(img)}
              >
                <img src={img} alt={`${productData.name} vista ${index + 1}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="product-details">
          <h1 className="product-title">{productData.name}</h1>
          <p className="product-price">{productData.price}</p>
          
          <p className="product-desc">{productData.description}</p>
          
          <ul className="product-specs">
            <li><strong>Material:</strong> {productData.material}</li>
            <li><strong>Medidas:</strong> {productData.measurements}</li>
            <li><strong>Resistencia:</strong> Hipoalergénico y resistente al agua</li>
          </ul>

          <div className="product-actions">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
            <button className="btn-primary flex-1">Añadir al Carrito</button>
          </div>
          
          <button className="btn-outline w-full mb-md">
            <Heart size={16} className="inline-icon" /> Añadir a lista de deseos
          </button>

          <div className="product-benefits">
            <div className="benefit-item">
              <Truck size={20} />
              <span>Envíos a todo el Perú (2-4 días hábiles)</span>
            </div>
            <div className="benefit-item">
              <ShieldCheck size={20} />
              <span>Garantía de calidad Arosa</span>
            </div>
            <div className="benefit-item">
              <RotateCcw size={20} />
              <span>Cambios hasta 7 días posteriores</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="related-products section-padding bg-background">
        <div className="container">
          <h2 className="section-title text-center">Completa tu look</h2>
          <div className="products-grid">
            <div className="product-card">
              <Link to={`/product/2`} className="product-img-wrap">
                <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600" alt="Pulsera Eterna" />
              </Link>
              <div className="product-info">
                <h3 className="product-name"><Link to={`/product/2`}>Pulsera Eterna</Link></h3>
                <p className="product-price">S/ 69.00</p>
              </div>
            </div>
            <div className="product-card">
              <Link to={`/product/3`} className="product-img-wrap">
                <img src="https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80&w=600" alt="Collar Arosa" />
              </Link>
              <div className="product-info">
                <h3 className="product-name"><Link to={`/product/3`}>Collar Clásico</Link></h3>
                <p className="product-price">S/ 85.00</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;
