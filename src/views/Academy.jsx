import { useState } from 'react';
import './Academy.css';

const courses = [
    {
        id: 1,
        title: 'Fundamentos de la Piel',
        description: 'Aprende a preparar tu lienzo para un acabado profesional y duradero.',
        lessons: '12 lecciones',
        duration: '4h 30m',
        image: '/portfolio/clean_girl_1.png',
        tag: 'Principiante'
    },
    {
        id: 2,
        title: 'Automaquillaje con Alma',
        description: 'Taller de 21 días para conectar con tu esencia y resaltar tu belleza natural.',
        lessons: '21 lecciones',
        duration: '8h 0h',
        image: '/portfolio/clean_girl_3.png',
        tag: 'Popular'
    },
    {
        id: 3,
        title: 'Expert Bridal Masterclass',
        description: 'Especialización para maquilladores en técnicas de novias de alta gama.',
        lessons: '15 lecciones',
        duration: '10h 0m',
        image: '/portfolio/clean_girl_2.png',
        tag: 'Avanzado'
    }
];

const Academy = () => {
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [isEnrolled, setIsEnrolled] = useState(false);

    const handleEnroll = (e) => {
        e.preventDefault();
        setIsEnrolled(true);
        setTimeout(() => {
            setSelectedCourse(null);
            setIsEnrolled(false);
        }, 3000);
    };

    return (
        <div className="view-container academy-view">
            <header className="academy-header">
                <h1 className="view-title">Academia <span className="text-soulful">Celicir</span></h1>
                <p className="view-subtitle">Formación diseñada para despertar tu mejor versión.</p>
            </header>

            <div className="courses-grid">
                {courses.map(course => (
                    <div key={course.id} className="course-card glow-card">
                        <div className="course-image-wrapper">
                            <img src={course.image} alt={course.title} className="course-image" />
                            <span className="course-tag">{course.tag}</span>
                        </div>
                        <div className="course-info">
                            <h3>{course.title}</h3>
                            <p>{course.description}</p>
                            <div className="course-meta">
                                <span>📚 {course.lessons}</span>
                                <span>⏱️ {course.duration}</span>
                            </div>
                            <button className="btn btn-full" onClick={() => setSelectedCourse(course)}>Empezar ahora</button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedCourse && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button className="modal-close" onClick={() => setSelectedCourse(null)}>×</button>
                        {isEnrolled ? (
                            <div className="enroll-success">
                                <div className="success-icon">✨</div>
                                <h2>¡Bienvenida a la Academia!</h2>
                                <p>Hemos enviado los detalles de acceso a tu correo. Prepárate para brillar.</p>
                            </div>
                        ) : (
                            <div className="enroll-form-container">
                                <span className="modal-subtitle">Inscripción</span>
                                <h2>{selectedCourse.title}</h2>
                                <p className="modal-desc">Completa tus datos para comenzar tu transformación hoy mismo.</p>
                                <form className="enroll-form" onSubmit={handleEnroll}>
                                    <div className="form-group-simple">
                                        <input type="text" placeholder="Tu nombre completo" required />
                                    </div>
                                    <div className="form-group-simple">
                                        <input type="email" placeholder="Tu mejor correo" required />
                                    </div>
                                    <button type="submit" className="btn btn-full">Confirmar Inscripción</button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Academy;
