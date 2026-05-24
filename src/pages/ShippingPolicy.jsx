const ShippingPolicy = () => {
  return (
    <div className="policy-page section-padding bg-light fadeIn">
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="section-title text-center">Política de Envíos</h1>
        
        <div style={{ padding: '0 2rem' }}>
          <p style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--color-text-light)' }}>
            En Arosa nos esforzamos para que recibas tus joyas de manera rápida y segura en cualquier lugar del Perú.
          </p>
          
          <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Cobertura</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-light)' }}>
            Realizamos despachos a nivel nacional, llegando a Lima Metropolitana y a todas las provincias del interior del Perú gracias a nuestras alianzas con los curiers más confiables y eficientes.
          </p>

          <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Tiempos de Entrega</h3>
          <ul style={{ marginBottom: '1.5rem', color: 'var(--color-text-light)', paddingLeft: '1.5rem', listStyleType: 'disc' }}>
            <li style={{ marginBottom: '0.5rem' }}><strong>Lima Metropolitana:</strong> 1 a 2 días hábiles desde la confirmación de la compra.</li>
            <li style={{ marginBottom: '0.5rem' }}><strong>Provincias:</strong> 3 a 5 días hábiles, dependiendo la zona central o periférica.</li>
          </ul>

          <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Seguimiento de Pedidos</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-light)' }}>
            Una vez validado el pago, tu pedido es empacado con todos los detalles premium que nos caracterizan. Se te proporcionará un número de seguimiento para que puedas rastrear la entrega en tiempo real.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;
