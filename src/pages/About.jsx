const About = () => {
  return (
    <div className="about-page section-padding bg-light fadeIn">
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="section-title text-center">Nuestra Historia</h1>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <img 
            src="https://images.unsplash.com/photo-1543265518-971c26f0bc0f?auto=format&fit=crop&q=80&w=1200" 
            alt="Arosa Suiza" 
            style={{ width: '100%', borderRadius: 'var(--border-radius)', marginBottom: '1.5rem', maxHeight: '400px', objectFit: 'cover' }} 
          />
        </div>
        
        <div style={{ padding: '0 2rem' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--color-text-light)', lineHeight: '1.8' }}>
            Arosa nace de la inspiración que nos brinda Arosa, un icónico destino en Suiza donde la serenidad, la elegancia natural y la exclusividad sutil se unen en perfecta armonía.
          </p>
          <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--color-text-light)', lineHeight: '1.8' }}>
            Nuestra marca fue creada con una misión muy clara: ofrecer joyas delicadas que eleven tu estilo, pero que por encima de todo, te hagan sentir especial en tu día a día. Nos enfocamos en un concepto de joyería accesible sin sacrificar la apariencia premium y sofisticada que mereces.
          </p>
          <h2 style={{ fontSize: '1.8rem', marginTop: '3rem', marginBottom: '1.5rem', fontFamily: 'var(--font-serif)' }}>La esencia de nuestro diseño</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--color-text-light)', lineHeight: '1.8' }}>
            Cada pieza de Arosa es pensada bajo un enfoque minimalista, femenino y romántico. Trabajamos con acero inoxidable de alta calidad para garantizar que tus accesorios no solo sean hermosos a la vista, sino resistentes para acompañarte en tu uso diario.
          </p>
          <p style={{ fontSize: '1.1rem', marginBottom: '3rem', color: 'var(--color-text-light)', lineHeight: '1.8' }}>
            Creemos firmemente en el poder de los pequeños detalles. Porque un simple collar o una delicada pulsera tienen el poder de transformar no solo cómo te ves, sino cómo te sientes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
