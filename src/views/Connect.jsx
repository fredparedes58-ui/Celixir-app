import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Connect.css';

const Connect = ({ onTabChange }) => {
    const [booked, setBooked] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const revealRef = useScrollReveal();

    return (
        <div className="view-container connect-view">
            <header className="connect-header" ref={revealRef}>
                <h1 className="view-title">Espacio <span className="text-soulful">Seguro</span></h1>
                <p className="view-subtitle">Conectemos de alma a alma. Mi prioridad es tu confianza.</p>
            </header>

            <div className="connect-options" ref={revealRef}>
                <div className="connect-card-large glow-card">
                    <div className="connect-content">
                        <h3>Coaching 1-a-1</h3>
                        <p>Sesiones personalizadas de 60 minutos para trabajar en tu técnica y seguridad frente al espejo.</p>
                        {booked ? (
                            <div className="success-message">✨ ¡Reserva recibida! Me pondré en contacto contigo hoy mismo.</div>
                        ) : (
                            <button className="btn btn-full" onClick={() => setBooked(true)}>Agendar Sesión</button>
                        )}
                    </div>
                </div>

                <div className="connect-secondary-grid">
                    <div className="connect-card-small glow-card">
                        <h3>Comunidad</h3>
                        <p>Únete al grupo privado de WhatsApp.</p>
                        <button className="btn btn-outline btn-full">Unirme</button>
                    </div>
                    <div className="connect-card-small glow-card">
                        <h3>Newsletter</h3>
                        <p>Tips semanales directos a tu email.</p>
                        {submitted ? (
                            <span className="success-inline">✓ ¡Registrada!</span>
                        ) : (
                            <button className="btn btn-outline btn-full" onClick={() => setSubmitted(true)}>Suscribirme</button>
                        )}
                    </div>
                </div>

                <div className="contact-section-compact">
                    <h3>¿Tienes dudas?</h3>
                    <p>Escríbeme directamente y hablemos de lo que necesites.</p>
                    <button className="btn btn-action-glow" onClick={() => onTabChange('contact')}>Enviar Mensaje</button>
                </div>
            </div>
        </div>
    );
};

export default Connect;
