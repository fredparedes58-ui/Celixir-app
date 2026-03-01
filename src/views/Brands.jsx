import useScrollReveal from '../hooks/useScrollReveal';
import './Brands.css';

const Brands = ({ onTabChange }) => {
    const revealRef = useScrollReveal();

    return (
        <div className="view-container brands-view">
            <header className="brands-header text-center" ref={revealRef}>
                <h1 className="view-title">Media <span className="text-soulful">Kit</span></h1>
                <p className="view-subtitle">Colaboraciones con marcas premium, agencias y sector editorial.</p>
            </header>

            <div className="stats-section" ref={revealRef}>
                <div className="stat-card glow-card">
                    <h3>25K+</h3>
                    <p>Comunidad Fiel</p>
                </div>
                <div className="stat-card glow-card">
                    <h3>7%</h3>
                    <p>Engagement Rate</p>
                </div>
                <div className="stat-card glow-card">
                    <h3>1.2M</h3>
                    <p>Impresiones Mes</p>
                </div>
            </div>

            <div className="collab-types-section" ref={revealRef}>
                <h2 className="section-title gradient-text">Vías de Colaboración</h2>
                <div className="philosophy-grid">
                    <div className="philosophy-item glow-card">
                        <h3>UGC & Content Creation</h3>
                        <p>Contenido nativo, aesthetic y de alta conversión para redes sociales de marca.</p>
                    </div>
                    <div className="philosophy-item glow-card">
                        <h3>Patrocinio Educativo</h3>
                        <p>Integración cuidada de productos en mis Masterclass y cursos de la Academia.</p>
                    </div>
                </div>
                <div className="philosophy-grid mt-4">
                    <div className="philosophy-item glow-card">
                        <h3>Dirección Editorial</h3>
                        <p>Sesiones de moda, beauty shoots y dirección de maquillaje en set.</p>
                    </div>
                    <div className="philosophy-item glow-card">
                        <h3>Brand Events</h3>
                        <p>Presencia, masterclasses presenciales y cobertura de lanzamientos.</p>
                    </div>
                </div>
            </div>

            <div className="featured-brands-section" ref={revealRef}>
                <h2 className="section-title text-center">En mi Kit</h2>
                <div className="brands-carousel glow-card">
                    <p className="text-center text-sm text-secondary">Marcas que confían en la metodología "Maquillaje con Alma"</p>
                    <div className="brands-logo-grid">
                        <span>Charlotte Tilbury</span>
                        <span>Rare Beauty</span>
                        <span>NARS</span>
                        <span>Fenty Beauty</span>
                    </div>
                </div>
            </div>

            <div className="contact-cta-section text-center mt-10" ref={revealRef}>
                <p className="mb-4">¿Preparados para elevar el impacto visual de tu marca?</p>
                <button className="btn btn-full btn-gold" onClick={() => onTabChange('contact')}>Solicitar Dossier & Tarifas</button>
            </div>
        </div>
    );
};

export default Brands;
