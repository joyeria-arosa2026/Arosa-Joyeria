import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';

const faqs = [
  {
    q: "¿Realizan envíos a provincia?",
    a: "Sí, realizamos envíos a todo el Perú mediante empresas de envío de confianza. Llegamos hasta la puerta de tu casa o agencia más cercana."
  },
  {
    q: "¿Cuánto demora el envío?",
    a: "Para Lima Metropolitana los envíos toman de 1 a 2 días hábiles tras la confirmación de la orden. Para provincias, el tiempo de entrega es de 3 a 5 días hábiles."
  },
  {
    q: "¿Las joyas se oxidan?",
    a: "Nuestras joyas están elaboradas en acero inoxidable de excelente calidad, lo que previene la oxidación bajo un cuidado normal. Mantiene ese look elegante y premium por mucho más tiempo."
  },
  {
    q: "¿Cómo cuidar mi joyería?",
    a: "Para prolongar el brillo, te recomendamos evitar el contacto directo con perfumes, cremas o químicos fuertes. Guárdalas en su empaque original cuando no las utilices y límpialas con un paño suave."
  },
  {
    q: "¿Puedo hacer cambios o devoluciones?",
    a: "Sí, aceptamos cambios y devoluciones dentro de los 7 días posteriores a la recepción del pedido. Las piezas deben estar sin uso y en su empaque original."
  },
  {
    q: "¿Los precios incluyen IGV?",
    a: "Sí, todos nuestros precios incluyen IGV. El precio que ves es el precio final."
  }
];

const FAQItem = ({ faq, isOpen, onClick, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="border-b border-border"
    >
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-left"
      >
        <span className="font-medium text-foreground pr-4">{faq.q}</span>
        <ChevronDown 
          className={`w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-muted-foreground leading-relaxed">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="min-h-screen bg-background pt-20 sm:pt-24">
      {/* Hero */}
      <section className="py-12 sm:py-16 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-3 block">
              Ayuda
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
              Preguntas Frecuentes
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Encuentra respuestas a las preguntas más comunes sobre nuestros productos y servicios.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-12 sm:py-16 bg-foreground dark-section">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl sm:text-3xl text-white mb-4">
              ¿Tienes otra duda?
            </h2>
            <p className="text-white/70 mb-6">
              Escríbenos directamente a través de WhatsApp y te ayudaremos con todo lo que necesites.
            </p>
            <motion.a
              href="https://wa.me/51999999999"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white font-medium text-sm hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Contactar por WhatsApp
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
