const ReturnPolicy = () => {
  return (
    <div className="policy-page section-padding bg-light fadeIn">
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="section-title text-center">Cambios y Devoluciones</h1>
        
        <div style={{ padding: '0 2rem' }}>
          <p style={{ fontSize: '1rem', marginBottom: '1.5rem', color: 'var(--color-text-light)' }}>
            Nuestra prioridad es que ames tu nueva joya Arosa. Si por algún motivo no te encuentras conforme, estamos para apoyarte.
          </p>

          <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Condiciones Generales</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-light)' }}>
            Puedes solicitar un cambio o devolución de saldo dentro de los primeros 7 días calendario posteriores a la recepción de tu pedido. Las piezas deben estar sin uso, en perfectas condiciones y dentro de su empaque original, conservando el espíritu premium con que fue entregado.
          </p>

          <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>¿Cómo solicitarlo?</h3>
          <ol style={{ marginBottom: '1.5rem', color: 'var(--color-text-light)', paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            <li style={{ marginBottom: '0.5rem' }}>Escríbenos a nuestro WhatsApp o correo oficial indicando tu número de pedido y la razón de tu solicitud.</li>
            <li style={{ marginBottom: '0.5rem' }}>Te contactaremos a la brevedad con las instrucciones de recojo o envío hacia nuestras instalaciones.</li>
            <li style={{ marginBottom: '0.5rem' }}>El costo de envío original no es reembolsable. Los costos de envío de retorno serán asumidos por el cliente salvo que exista una falla de fábrica en el producto.</li>
          </ol>

          <h3 style={{ marginTop: '2rem', marginBottom: '1rem' }}>Fallos de Fábrica</h3>
          <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-light)' }}>
            La calidad es uno de nuestros pilares. Sin embargo, si tu pieza tuviese algún defecto de fabricación (cierres, baño prematuro, etc.), asumiremos el cambio íntegro dentro de los primeros 30 días sin costo adicional alguno.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReturnPolicy;
