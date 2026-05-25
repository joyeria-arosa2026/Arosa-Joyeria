import { motion } from 'framer-motion';
import { RotateCcw, Shield, MessageCircle, CheckCircle } from 'lucide-react';

const ReturnPolicy = () => {
  const steps = [
    'Escríbenos a nuestro WhatsApp o correo oficial indicando tu número de pedido y la razón de tu solicitud.',
    'Te contactaremos a la brevedad con las instrucciones de recojo o envío hacia nuestras instalaciones.',
    'Una vez recibido y verificado el producto, procederemos con el cambio o reembolso según corresponda.'
  ];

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
              Información
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
              Cambios y Devoluciones
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Nuestra prioridad es que ames tu nueva joya Arosa. Si por algún motivo no te encuentras conforme, estamos para apoyarte.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Conditions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <RotateCcw className="w-6 h-6 text-accent" />
              <h2 className="font-serif text-2xl text-foreground">Condiciones Generales</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Puedes solicitar un cambio o devolución de saldo dentro de los primeros 
              <strong className="text-foreground"> 7 días calendario</strong> posteriores a la recepción de tu pedido. 
              Las piezas deben estar sin uso, en perfectas condiciones y dentro de su empaque original, 
              conservando el espíritu premium con que fue entregado.
            </p>
          </motion.div>

          {/* Process */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-6">
              <MessageCircle className="w-6 h-6 text-accent" />
              <h2 className="font-serif text-2xl text-foreground">¿Cómo solicitarlo?</h2>
            </div>
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-8 h-8 bg-accent text-foreground font-medium flex items-center justify-center flex-shrink-0 text-sm">
                    {index + 1}
                  </div>
                  <p className="text-muted-foreground pt-1">{step}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Important Notes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 bg-secondary mb-12"
          >
            <h3 className="font-serif text-xl text-foreground mb-4">Información Importante</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  El costo de envío original no es reembolsable.
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  Los costos de envío de retorno serán asumidos por el cliente salvo que exista una falla de fábrica.
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  Las piezas personalizadas o grabadas no son elegibles para devolución.
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Factory Defects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 bg-foreground text-white dark-section"
          >
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-accent" />
              <h3 className="font-serif text-xl">Garantía por Fallos de Fábrica</h3>
            </div>
            <p className="text-white/80 leading-relaxed">
              La calidad es uno de nuestros pilares. Si tu pieza tuviese algún defecto de 
              fabricación (cierres, baño prematuro, etc.), asumiremos el cambio íntegro dentro 
              de los primeros <strong className="text-white">30 días</strong> sin costo adicional alguno.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ReturnPolicy;
