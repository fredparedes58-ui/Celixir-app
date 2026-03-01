import useScrollReveal from '../hooks/useScrollReveal';
import './Home.css';

const Home = ({ onTabChange }) => {
    const revealRef = useScrollReveal();

    return (
        <div className="view-container home-view">
            <section className="hero-section" ref={revealRef}>
                <div className="hero-content">
                    <h1 className="hero-title">Maquillaje <span className="text-soulful">con Alma</span></h1>
                    <p className="hero-description">
                        No se trata solo de aplicar producto, se trata de redescubrir tu esencia natural y entrenar tu confianza.
                    </p>
                    <button className="btn" onClick={() => onTabChange('academy')}>Descubrir experiencias</button>
                </div>
                <div className="hero-image-container">
                    <img src="/portfolio/clean_girl_1.png" alt="Celicir" className="hero-image" />
                </div>
            </section>

            <div className="b2b-ticker-container" onClick={() => onTabChange('brands')}>
                <div className="b2b-ticker-content">
                    <span>✨ Abierta a Colaboraciones Q3</span>
                    <span className="ticker-separator">•</span>
                    <span>Dirección Editorial de Maquillaje</span>
                    <span className="ticker-separator">•</span>
                    <span>Creación de Contenido Beauty (UGC)</span>
                    <span className="ticker-separator">•</span>
                    <span>Masterclass Sponsor</span>
                    {/* Duplicate for infinite effect */}
                    <span aria-hidden="true" className="ticker-separator">•</span>
                    <span aria-hidden="true">✨ Abierta a Colaboraciones Q3</span>
                    <span aria-hidden="true" className="ticker-separator">•</span>
                    <span aria-hidden="true">Dirección Editorial de Maquillaje</span>
                    <span aria-hidden="true" className="ticker-separator">•</span>
                    <span aria-hidden="true">Creación de Contenido Beauty (UGC)</span>
                    <span aria-hidden="true" className="ticker-separator">•</span>
                    <span aria-hidden="true">Masterclass Sponsor</span>
                </div>
            </div>

            <section className="masterclass-spotlight" ref={revealRef}>
                <div className="spotlight-card glow-card">
                    <span className="spotlight-tag">Próxima Masterclass</span>
                    <h2 className="gradient-text">Piel de Cristal: El Secreto del Glow</h2>
                    <p>Únete a nuestra sesión en vivo este domingo. Aprende la técnica coreana adaptada a tu esencia.</p>
                    <div className="spotlight-details">
                        <span>📅 Domingo 15, 18:00h</span>
                        <span>📍 Sesión Online (Zoom)</span>
                    </div>
                    <button className="btn btn-full btn-gold" onClick={() => onTabChange('academy')}>Reservar mi plaza</button>
                </div>
            </section>

            <section className="manifesto-section" ref={revealRef}>
                <h2 className="section-title gradient-text">Mi Filosofía</h2>
                <div className="philosophy-grid">
                    <div className="philosophy-item glow-card">
                        <h3>Esencia</h3>
                        <p>Resaltamos lo que ya eres, sin máscaras.</p>
                    </div>
                    <div className="philosophy-item glow-card">
                        <h3>Confianza</h3>
                        <p>El maquillaje es una herramienta de empoderamiento.</p>
                    </div>
                </div>
            </section>

            <section className="testimonials-section" ref={revealRef}>
                <h2 className="section-title">Lo que dicen de mí</h2>
                <div className="testimonials-grid">
                    <div className="testimonial-card glow-card">
                        <p className="testimonial-text">"Celi tiene un don especial. No solo me dejó guapísima para mi boda, sino que me hizo sentir segura y tranquila."</p>
                        <span className="testimonial-author">Elena R.</span>
                    </div>
                    <div className="testimonial-card glow-card">
                        <p className="testimonial-text">"El taller de automaquillaje cambió mi forma de ver el espejo. Ahora sé resaltar lo que me gusta de mí."</p>
                        <span className="testimonial-author">Sofía M.</span>
                    </div>
                </div>
                <div className="home-footer-links">
                    <button className="btn btn-outline" onClick={() => onTabChange('portfolio')}>Ver Portfolio completo</button>
                </div>
            </section>
        </div>
    );
};

export default Home;
