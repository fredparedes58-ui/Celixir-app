import './StoryHighlights.css';

const highlights = [
    { id: 1, title: 'Automaquillaje', image: '/portfolio/clean_girl_3.png' },
    { id: 2, title: 'Esencia', image: '/portfolio/clean_girl_1.png' },
    { id: 3, title: 'Experiencias', image: '/portfolio/clean_girl_2.png' },
    { id: 4, title: 'Tips Rápidos', image: '/portfolio/everyday.png' },
    { id: 5, title: 'Confianza', image: '/portfolio/glamour.png' },
];

const StoryHighlights = () => {
    return (
        <div className="highlights-container">
            <div className="highlights-scroll">
                {highlights.map((highlight) => (
                    <div key={highlight.id} className="highlight-item">
                        <div className="highlight-ring">
                            <img
                                src={highlight.image}
                                alt={highlight.title}
                                className="highlight-img"
                            />
                        </div>
                        <span className="highlight-title">{highlight.title}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StoryHighlights;
