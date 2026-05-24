const FAQ = () => {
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
    }
  ];

  return (
    <div className="faq-page section-padding bg-light fadeIn">
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="section-title text-center">Preguntas Frecuentes</h1>
        
        <div style={{ marginTop: '3rem' }}>
          {faqs.map((faq, index) => (
            <div key={index} style={{ marginBottom: '2rem', borderBottom: '1px solid var(--color-border)', paddingBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.8rem', fontFamily: 'var(--font-sans)', fontWeight: '600' }}>{faq.q}</h3>
              <p style={{ color: 'var(--color-text-light)', lineHeight: '1.6' }}>{faq.a}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center', backgroundColor: 'var(--color-background)', padding: '3rem', borderRadius: 'var(--border-radius)' }}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>¿Tienes otra duda?</h2>
          <p style={{ color: 'var(--color-text-light)', marginBottom: '1.5rem' }}>Escríbenos directamente a través de WhatsApp y te ayudaremos con todo lo que necesites.</p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
