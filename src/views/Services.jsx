import './Services.css';
import useScrollReveal from '../hooks/useScrollReveal';

const services = [
    {
        title: 'Novias con Alma',
        description: 'Maquillaje de larga duración con un enfoque en tu esencia natural para el día más especial.',
        price: 'Desde 150€',
        icon: '💍'
    },
    {
        title: 'Social Glam',
        description: 'Para eventos, cenas o celebraciones donde quieres brillar con tu mejor versión.',
        price: 'Desde 60€',
        icon: '✨'
    },
    {
        title: 'Clase Automaquillaje',
        description: 'Taller personalizado para aprender a resaltar tus facciones y ganar seguridad.',
        price: '80€ / sesión',
        icon: '💄'
    },
    {
        title: 'Dirección Editorial',
        description: 'Maquillaje para campañas, e-commerce, moda y producciones audiovisuales.',
        price: 'Tarifa Media Jornada / Completa',
        icon: '📸'
    },
    {
        title: 'Creación UGC & PR',
        description: 'Desarrollo de contenido nativo en vídeo para marcas de belleza y skincare.',
        price: 'Consultar Media Kit',
        icon: '📱'
    }
];

const Services = () => {
    const revealRef = useScrollReveal();

    return (
        <div className="view-container services-view">
            <h1 className="view-title" ref={revealRef}>Servicios & <span className="text-soulful">Experiencias</span></h1>
            <div className="services-grid" ref={revealRef}>
                {services.map((service, index) => (
                    <div key={index} className="service-card glow-card">
                        <div className="service-icon">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <span className="service-price">{service.price}</span>
                        <button className="btn btn-outline btn-full">Reservar</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Services;
