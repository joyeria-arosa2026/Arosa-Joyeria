import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Truck, RotateCcw, Heart, Minus, Plus, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Product = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const productData = {
    name: "Collar Lumière",
    price: 89.00,
    description: "Una pieza delicada que captura la luz con cada movimiento. Diseñada para ser ese detalle sutil que completa tu look diario, haciéndote sentir especial sin esfuerzo.",
    material: "Acero inoxidable con baño de oro 18k",
    measurements: "40cm + 5cm de extensión",
    category: "Collares",
    rating: 5,
    reviews: 24,
    images: [
      "https://images.unsplash.com/photo-1599643478514-4a1101859efc?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800"
    ]
  };

  const relatedProducts = [
    { id: 2, name: 'Pulsera Eterna', price: 69.00, image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600', category: 'Pulseras' },
    { id: 3, name: 'Collar Clásico', price: 85.00, image: 'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80&w=600', category: 'Collares' },
    { id: 4, name: 'Set Minimalista', price: 139.00, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600', category: 'Sets' },
  ];

  const benefits = [
    { icon: Truck, text: 'Envíos a todo el Perú (2-4 días hábiles)' },
    { icon: ShieldCheck, text: 'Garantía de calidad Arosa' },
    { icon: RotateCcw, text: 'Cambios hasta 7 días posteriores' },
  ];

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % productData.images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + productData.images.length) % productData.images.length);
  };

  return (
    <div className="min-h-screen bg-background pt-20 sm:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="mb-6 sm:mb-8">
          <ol className="flex items-center gap-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-accent transition-colors">Inicio</Link></li>
            <li>/</li>
            <li><Link to="/catalogo" className="hover:text-accent transition-colors">{productData.category}</Link></li>
            <li>/</li>
            <li className="text-foreground">{productData.name}</li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden bg-secondary">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImageIndex}
                  src={productData.images[activeImageIndex]}
                  alt={productData.name}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                aria-label="Imagen anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                aria-label="Siguiente imagen"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="absolute top-4 right-4 w-10 h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-background transition-colors"
                aria-label="Agregar a favoritos"
              >
                <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-accent text-accent' : 'text-foreground'}`} />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 sm:gap-4">
              {productData.images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`relative flex-1 aspect-square overflow-hidden transition-all duration-300 ${
                    activeImageIndex === index ? 'ring-2 ring-accent' : 'opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${productData.name} vista ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:py-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-accent text-xs tracking-[0.2em] uppercase mb-2 block">
                {productData.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl text-foreground mb-2">
                {productData.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[...Array(productData.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({productData.reviews} reseñas)
                </span>
              </div>

              <p className="text-2xl sm:text-3xl text-foreground font-medium mb-6">
                S/ {productData.price.toFixed(2)}
              </p>

              <p className="text-muted-foreground leading-relaxed mb-6">
                {productData.description}
              </p>

              {/* Specs */}
              <div className="border-t border-b border-border py-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Material</span>
                  <span className="text-foreground">{productData.material}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Medidas</span>
                  <span className="text-foreground">{productData.measurements}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Resistencia</span>
                  <span className="text-foreground">Hipoalergénico y resistente al agua</span>
                </div>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4 mb-4">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-12 h-12 flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-foreground font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-12 h-12 flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-3 px-6 bg-foreground text-background font-medium tracking-wider text-sm hover:bg-accent transition-colors"
                >
                  Añadir al Carrito
                </motion.button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="w-full py-3 px-6 border border-border text-foreground font-medium tracking-wider text-sm hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-2"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-accent text-accent' : ''}`} />
                {isWishlisted ? 'En tu lista de deseos' : 'Añadir a lista de deseos'}
              </motion.button>

              {/* Benefits */}
              <div className="mt-8 space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <benefit.icon className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{benefit.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="py-16 sm:py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-3 block">
              Recomendados
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              Completa tu look
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {relatedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[3/4] overflow-hidden bg-background mb-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="text-center">
                    <span className="text-xs text-muted-foreground tracking-wider uppercase mb-1 block">
                      {product.category}
                    </span>
                    <h3 className="font-serif text-lg text-foreground mb-1 group-hover:text-accent transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-foreground font-medium">S/ {product.price.toFixed(2)}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;
