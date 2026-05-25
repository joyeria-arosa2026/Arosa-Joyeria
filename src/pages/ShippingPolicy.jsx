import { motion } from 'framer-motion';
import { Truck, Clock, MapPin, Package } from 'lucide-react';

const shippingInfo = [
  {
    icon: MapPin,
    title: 'Cobertura Nacional',
    description: 'Realizamos despachos a nivel nacional, llegando a Lima Metropolitana y a todas las provincias del Perú.'
  },
  {
    icon: Clock,
    title: 'Tiempos de Entrega',
    list: [
      { label: 'Lima Metropolitana', value: '1 a 2 días hábiles' },
      { label: 'Provincias', value: '3 a 5 días hábiles' }
    ]
  },
  {
    icon: Package,
    title: 'Empaque Premium',
    description: 'Cada pedido es empacado con todos los detalles premium que nos caracterizan, perfecto para regalo o para ti.'
  },
  {
    icon: Truck,
    title: 'Seguimiento',
    description: 'Se te proporcionará un número de seguimiento para que puedas rastrear la entrega en tiempo real.'
  }
];

const ShippingPolicy = () => {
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
              Política de Envíos
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              En Arosa nos esforzamos para que recibas tus joyas de manera rápida y segura en cualquier lugar del Perú.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-8">
            {shippingInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-secondary"
              >
                <item.icon className="w-8 h-8 text-accent mb-4" />
                <h3 className="font-serif text-xl text-foreground mb-3">{item.title}</h3>
                {item.description && (
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                )}
                {item.list && (
                  <ul className="space-y-2">
                    {item.list.map((listItem) => (
                      <li key={listItem.label} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{listItem.label}</span>
                        <span className="text-foreground font-medium">{listItem.value}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 sm:p-8 bg-foreground text-white dark-section"
          >
            <h3 className="font-serif text-xl mb-4">Información Importante</h3>
            <ul className="space-y-3 text-white/80 text-sm">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span>Los tiempos de entrega se cuentan a partir de la confirmación del pago.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span>Los envíos se realizan de lunes a viernes en horario laboral.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                <span>Trabajamos con las empresas de envío más confiables del país.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ShippingPolicy;
