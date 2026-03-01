import { useState } from 'react';
import './Contact.css';
import useScrollReveal from '../hooks/useScrollReveal';

const Contact = () => {
    const revealRef = useScrollReveal();
    const [contactType, setContactType] = useState('individual'); // 'individual' or 'brand'
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    return (
        <div className="view-container contact-view">
            <h1 className="view-title" ref={revealRef}>Hablemos <span className="text-soulful">de ti</span></h1>

            <div className="contact-type-selector" ref={revealRef}>
                <button
                    className={`type-btn ${contactType === 'individual' ? 'active' : ''}`}
                    onClick={() => setContactType('individual')}
                >
                    Soy un Particular
                </button>
                <button
                    className={`type-btn ${contactType === 'brand' ? 'active' : ''}`}
                    onClick={() => setContactType('brand')}
                >
                    Soy una Marca / Agencia
                </button>
            </div>

            <div className="contact-card glow-card" ref={revealRef}>
                {isSubmitted ? (
                    <div className="success-message">
                        <span className="success-icon">✨</span>
                        <h3>¡Mensaje Recibido!</h3>
                        <p>Gracias por contactar. Te responderé lo antes posible.</p>
                    </div>
                ) : (
                    <>
                        <p className="contact-intro">
                            {contactType === 'individual'
                                ? 'Si tienes alguna duda o quieres reservar una experiencia personalizada, rellena el formulario.'
                                : 'Si deseas solicitar el Media Kit, tarifas o proponer una colaboración, cuéntame sobre tu proyecto.'}
                        </p>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>{contactType === 'individual' ? 'Nombre' : 'Nombre / Empresa'}</label>
                                <input type="text" placeholder={contactType === 'individual' ? 'Tu nombre' : 'Nombre de la agencia o marca'} required />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" placeholder={contactType === 'individual' ? 'tu@email.com' : 'hola@marca.com'} required />
                            </div>
                            {contactType === 'brand' && (
                                <div className="form-group">
                                    <label>Tipo de Proyecto</label>
                                    <select required defaultValue="">
                                        <option value="" disabled>Selecciona una opción</option>
                                        <option value="ugc">Creación UGC / Patrocinio</option>
                                        <option value="editorial">Dirección Editorial / Shooting</option>
                                        <option value="masterclass">Evento / Masterclass</option>
                                        <option value="other">Otro</option>
                                    </select>
                                </div>
                            )}
                            <div className="form-group">
                                <label>Mensaje</label>
                                <textarea placeholder={contactType === 'individual' ? '¿En qué puedo ayudarte?' : 'Detalles de la campaña, fechas, presupuesto estimado...'} required></textarea>
                            </div>
                            <button className="btn btn-full" type="submit">Enviar mensaje</button>
                        </form>
                    </>
                )}
            </div>

            <div className="social-links-contact">
                <h3>También puedes encontrarme en:</h3>
                <div className="social-icons">
                    <span>Instagram</span>
                    <span>WhatsApp</span>
                    <span>Email</span>
                </div>
            </div>
        </div>
    );
};

export default Contact;
