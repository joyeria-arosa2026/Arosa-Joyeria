import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, ShoppingBag, Star, Truck, Shield, Gift, Sparkles } from 'lucide-react';
import { useState } from 'react';

// Placeholder product data
const featuredProducts = [
  { 
    id: 1, 
    name: 'Collar Lumière', 
    price: 89.00, 
    image: 'https://images.unsplash.com/photo-1599643478514-4a1101859efc?auto=format&fit=crop&q=80&w=600',
    category: 'Collares'
  },
  { 
    id: 2, 
    name: 'Pulsera Eterna', 
    price: 69.00, 
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    category: 'Pulseras'
  },
  { 
    id: 3, 
    name: 'Set Minimalista', 
    price: 139.00, 
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    category: 'Sets'
  },
  { 
    id: 4, 
    name: 'Anillo Aurora', 
    price: 59.00, 
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=600',
    category: 'Anillos'
  },
];

const categories = [
  { 
    name: 'Anillos', 
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&q=80&w=600',
    count: 24
  },
  { 
    name: 'Collares', 
    image: 'https://images.unsplash.com/photo-1599643478514-4a1101859efc?auto=format&fit=crop&q=80&w=600',
    count: 32
  },
  { 
    name: 'Pulseras', 
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=600',
    count: 18
  },
  { 
    name: 'Aretes', 
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    count: 28
  },
];

const testimonials = [
  {
    id: 1,
    name: 'María García',
    text: 'Las joyas de Arosa superaron mis expectativas. La calidad es increíble y el servicio al cliente excepcional.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 2,
    name: 'Carolina López',
    text: 'Compré un collar para mi mamá y quedó encantada. El empaque es hermoso, perfecto para regalo.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 3,
    name: 'Ana Martínez',
    text: 'Elegantes, duraderas y a un precio accesible. Ya es mi tienda favorita de joyas.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  },
];

const features = [
  { icon: Shield, title: 'Acero Inoxidable', description: 'Resistentes al uso diario' },
  { icon: Sparkles, title: 'Diseños Exclusivos', description: 'Elegancia minimalista' },
  { icon: Gift, title: 'Empaque Premium', description: 'Ideal para regalo' },
  { icon: Truck, title: 'Envío Nacional', description: 'A todo el Perú' },
];

const instagramImages = [
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=400',
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const ProductCard = ({ product }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={fadeInUp}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4">
        <Link to={`/product/${product.id}`}>
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.6 }}
          />
        </Link>
        
        {/* Wishlist Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          className="absolute top-3 right-3 w-10 h-10 bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:bg-background transition-colors"
          onClick={() => setIsWishlisted(!isWishlisted)}
          aria-label="Agregar a favoritos"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${isWishlisted ? 'fill-accent text-accent' : 'text-foreground'}`} 
          />
        </motion.button>

        {/* Quick Add Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-4 left-4 right-4"
        >
          <button className="w-full py-3 bg-foreground text-background text-sm font-medium tracking-wider hover:bg-accent transition-colors flex items-center justify-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            Agregar al carrito
          </button>
        </motion.div>
      </div>

      <div className="text-center">
        <span className="text-xs text-muted-foreground tracking-wider uppercase mb-1 block">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-lg text-foreground mb-1 hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-foreground font-medium">S/ {product.price.toFixed(2)}</p>
      </div>
    </motion.div>
  );
};

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=2000"
            alt="Joyería Arosa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/40 to-foreground/70" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-accent text-sm tracking-[0.3em] uppercase mb-4 sm:mb-6">
              Colección 2026
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-4 sm:mb-6 leading-tight text-balance">
              Joyas que cuentan tu historia
            </h1>
            <p className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-10 text-pretty">
              Elegancia y sofisticación en cada detalle. Descubre piezas únicas que realzan tu belleza natural.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/catalogo"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-foreground font-medium tracking-wider text-sm hover:bg-accent/90 transition-colors"
                >
                  Ver Catálogo
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/colecciones"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-white text-white font-medium tracking-wider text-sm hover:bg-white hover:text-foreground transition-colors"
                >
                  Comprar Ahora
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/50 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Bar */}
      <section className="bg-foreground py-6 sm:py-8 dark-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 sm:gap-4"
              >
                <feature.icon className="w-5 h-5 sm:w-6 sm:h-6 text-accent flex-shrink-0" />
                <div>
                  <h4 className="text-white text-xs sm:text-sm font-medium">{feature.title}</h4>
                  <p className="text-white/60 text-xs hidden sm:block">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-3 block">
              Explora
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground">
              Nuestras Categorías
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          >
            {categories.map((category, index) => (
              <motion.div key={category.name} variants={fadeInUp}>
                <Link
                  to={`/categoria/${category.name.toLowerCase()}`}
                  className="group relative aspect-[3/4] overflow-hidden block"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                    <h3 className="font-serif text-xl sm:text-2xl text-white mb-1">
                      {category.name}
                    </h3>
                    <span className="text-white/60 text-xs sm:text-sm">
                      {category.count} productos
                    </span>
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/50 transition-colors duration-300" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12 sm:mb-16"
          >
            <div>
              <span className="text-accent text-xs tracking-[0.3em] uppercase mb-3 block">
                Destacados
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground">
                Productos Destacados
              </h2>
            </div>
            <Link
              to="/catalogo"
              className="inline-flex items-center gap-2 text-foreground hover:text-accent transition-colors text-sm font-medium"
            >
              Ver todo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8"
          >
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-24 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                Nuestra Historia
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-6 leading-tight">
                Elegancia que trasciende el tiempo
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                En Arosa, creemos que cada joya cuenta una historia. Nuestras piezas son 
                cuidadosamente diseñadas para celebrar los momentos especiales de tu vida, 
                desde lo cotidiano hasta lo extraordinario.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Utilizamos acero inoxidable de la más alta calidad para crear joyas 
                duraderas que mantienen su brillo con el paso del tiempo, perfectas para 
                acompañarte en cada momento.
              </p>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-foreground text-foreground font-medium tracking-wider text-sm hover:bg-foreground hover:text-background transition-colors"
                >
                  Conoce Más
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=800"
                  alt="Arosa Joyería"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute -bottom-4 -left-4 sm:-bottom-8 sm:-left-8 w-32 sm:w-48 h-32 sm:h-48 bg-accent/10 -z-10" />
                <div className="absolute -top-4 -right-4 sm:-top-8 sm:-right-8 w-32 sm:w-48 h-32 sm:h-48 border border-accent/30 -z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-24 bg-foreground dark-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-3 block">
              Testimonios
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white">
              Lo que dicen nuestras clientas
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 sm:p-10 mb-8">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-white/90 text-lg sm:text-xl font-serif italic leading-relaxed mb-6">
                  {`"${testimonials[currentTestimonial].text}"`}
                </p>
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={testimonials[currentTestimonial].image}
                    alt={testimonials[currentTestimonial].name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <span className="text-white font-medium">
                    {testimonials[currentTestimonial].name}
                  </span>
                </div>
              </div>

              <div className="flex justify-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentTestimonial 
                        ? 'bg-accent w-6' 
                        : 'bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Ver testimonio ${index + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instagram Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-3 block">
              @arosajoyeria
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
              Síguenos en Instagram
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Inspírate con nuestras últimas creaciones y únete a nuestra comunidad.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-4"
          >
            {instagramImages.map((image, index) => (
              <motion.a
                key={index}
                href="https://instagram.com/arosajoyeria"
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeInUp}
                className="relative aspect-square overflow-hidden group"
              >
                <img
                  src={image}
                  alt={`Instagram ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                  <svg 
                    className="w-6 h-6 sm:w-8 sm:h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
