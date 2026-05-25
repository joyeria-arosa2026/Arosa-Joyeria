import { motion } from 'framer-motion';
import { Heart, Shield, Sparkles, Award } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Pasión por el Detalle',
    description: 'Cada pieza es cuidadosamente diseñada pensando en ti y en los momentos especiales que quieres crear.'
  },
  {
    icon: Shield,
    title: 'Calidad Premium',
    description: 'Utilizamos acero inoxidable de la más alta calidad para garantizar durabilidad y brillo duradero.'
  },
  {
    icon: Sparkles,
    title: 'Diseño Exclusivo',
    description: 'Creamos piezas únicas que combinan elegancia atemporal con tendencias contemporáneas.'
  },
  {
    icon: Award,
    title: 'Compromiso Total',
    description: 'Nos dedicamos a brindarte una experiencia excepcional, desde la compra hasta el empaque.'
  }
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1543265518-971c26f0bc0f?auto=format&fit=crop&q=80&w=2000"
            alt="Arosa Joyería"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/60" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
            Nuestra Historia
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            Sobre Arosa
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Donde la elegancia se encuentra con la sofisticación
          </p>
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=800"
                  alt="Joyería Arosa"
                  className="w-full aspect-[4/5] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 -z-10" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
                Nuestra Inspiración
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-6">
                La esencia de la elegancia suiza
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Arosa nace de la inspiración que nos brinda Arosa, un icónico destino en 
                Suiza donde la serenidad, la elegancia natural y la exclusividad sutil se 
                unen en perfecta armonía.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nuestra marca fue creada con una misión muy clara: ofrecer joyas delicadas 
                que eleven tu estilo, pero que por encima de todo, te hagan sentir especial 
                en tu día a día. Nos enfocamos en un concepto de joyería accesible sin 
                sacrificar la apariencia premium y sofisticada que mereces.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Cada pieza de Arosa es pensada bajo un enfoque minimalista, femenino y 
                romántico. Trabajamos con acero inoxidable de alta calidad para garantizar 
                que tus accesorios no solo sean hermosos a la vista, sino resistentes para 
                acompañarte en tu uso diario.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-3 block">
              Lo que nos define
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-foreground">
              Nuestros Valores
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-background flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-accent" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 sm:py-24 bg-foreground dark-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">
              Nuestra Misión
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white mb-8 leading-tight">
              Creemos firmemente en el poder de los pequeños detalles
            </h2>
            <p className="text-white/70 text-lg leading-relaxed">
              Porque un simple collar o una delicada pulsera tienen el poder de transformar 
              no solo cómo te ves, sino cómo te sientes. Queremos ser parte de tus momentos 
              especiales, acompañándote con piezas que reflejen tu esencia única.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl sm:text-4xl text-foreground mb-4">
                Descubre nuestra colección
              </h2>
              <p className="text-muted-foreground mb-6">
                Explora nuestras piezas cuidadosamente seleccionadas y encuentra la joya 
                perfecta que te haga brillar.
              </p>
              <motion.a
                href="/catalogo"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium tracking-wider text-sm hover:bg-accent transition-colors"
              >
                Ver Catálogo
              </motion.a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <img
                src="https://images.unsplash.com/photo-1599643478514-4a1101859efc?auto=format&fit=crop&q=80&w=400"
                alt="Collar Arosa"
                className="w-full aspect-square object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=400"
                alt="Pulsera Arosa"
                className="w-full aspect-square object-cover mt-8"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
