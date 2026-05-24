import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  const phoneNumber = "51999999999"; 
  const defaultMessage = "Hola Arosa, me gustaría recibir más información sobre sus joyas ✨";
  const wppLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a href={wppLink} target="_blank" rel="noopener noreferrer" className="floating-wpp" aria-label="Contactar por WhatsApp">
      <MessageCircle size={28} />
      <span className="wpp-tooltip">¡Escríbenos!</span>
    </a>
  );
};

export default FloatingWhatsApp;
