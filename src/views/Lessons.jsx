import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './Lessons.css';

const lessons = [
    {
        id: 1,
        title: 'Masaje Facial Preparatorio',
        category: 'Técnicas',
        thumbnail: '/portfolio/clean_girl_2.png',
        duration: '5:24',
        views: '1.2k'
    },
    {
        id: 2,
        title: 'Bases de Maquillaje vs. Tintas',
        category: 'Productos',
        thumbnail: '/portfolio/clean_girl_1.png',
        duration: '8:15',
        views: '3.5k'
    },
    {
        id: 3,
        title: 'El Secreto de las Cejas Orgánicas',
        category: 'Tips Rápidos',
        thumbnail: '/portfolio/clean_girl_3.png',
        duration: '3:45',
        views: '2.8k'
    },
    {
        id: 4,
        title: 'Contorno para Rostros Reales',
        category: 'Técnicas',
        thumbnail: '/portfolio/clean_girl_1.png',
        duration: '12:10',
        views: '1.9k'
    }
];

const Lessons = () => {
    const [activeFilter, setActiveFilter] = useState('Todos');
    const [selectedVideo, setSelectedVideo] = useState(null);
    const revealRef = useScrollReveal();

    const filteredLessons = activeFilter === 'Todos'
        ? lessons
        : lessons.filter(l => l.category === activeFilter || (activeFilter === 'Tips' && l.category === 'Tips Rápidos'));

    const categories = ['Todos', 'Técnicas', 'Productos', 'Tips'];

    return (
        <div className="view-container lessons-view">
            <header className="lessons-header" ref={revealRef}>
                <h1 className="view-title">Lecciones <span className="text-soulful">Diarias</span></h1>
                <div className="category-filter">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
                            onClick={() => setActiveFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </header>

            <div className="lessons-feed" ref={revealRef}>
                {filteredLessons.map(lesson => (
                    <div key={lesson.id} className="lesson-item glow-card" onClick={() => setSelectedVideo(lesson)}>
                        <div className="lesson-thumbnail-wrapper">
                            <img src={lesson.thumbnail} alt={lesson.title} className="lesson-thumbnail" />
                            <span className="lesson-duration">{lesson.duration}</span>
                            <div className="play-overlay">
                                <svg fill="currentColor" viewBox="0 0 24 24" width="40" height="40"><path d="M8 5v14l11-7z"></path></svg>
                            </div>
                        </div>
                        <div className="lesson-content">
                            <span className="lesson-category">{lesson.category}</span>
                            <h3>{lesson.title}</h3>
                            <div className="lesson-footer">
                                <span>👁️ {lesson.views} visualizaciones</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedVideo && (
                <div className="modal-overlay" onClick={() => setSelectedVideo(null)}>
                    <div className="modal-content video-modal" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedVideo(null)}>×</button>
                        <div className="video-player-mock">
                            <img src={selectedVideo.thumbnail} alt={selectedVideo.title} className="video-placeholder" />
                            <div className="video-loader">
                                <div className="loader-spinner"></div>
                                <p>Cargando lección con alma...</p>
                            </div>
                        </div>
                        <div className="video-info-panel">
                            <span className="modal-subtitle">{selectedVideo.category}</span>
                            <h2>{selectedVideo.title}</h2>
                            <p>En esta lección profundizaremos en la técnica y la conexión emocional que necesitas para brillar.</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Lessons;
