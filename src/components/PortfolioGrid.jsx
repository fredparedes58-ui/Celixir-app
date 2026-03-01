import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import './PortfolioGrid.css';

const portfolioItems = [
    { id: 1, src: '/portfolio/clean_girl_1.png', alt: 'Clean Girl Makeup', category: 'Clean Beauty' },
    { id: 2, src: '/portfolio/editorial_1.png', alt: 'Editorial High Fashion', category: 'Editorial' },
    { id: 3, src: '/portfolio/clean_girl_3.png', alt: 'Soft Glam Makeup', category: 'Clean Beauty' },
    { id: 4, src: '/portfolio/bridal_1.png', alt: 'Luminous Bridal Makeup', category: 'Novias' },
    { id: 5, src: '/portfolio/clean_girl_2.png', alt: 'Natural Glow Makeup', category: 'Clean Beauty' },
    // Reusing some images for grid density, marked with appropriate categories
    { id: 6, src: '/portfolio/editorial_1.png', alt: 'Editorial Detail', category: 'Editorial' },
    { id: 7, src: '/portfolio/clean_girl_1.png', alt: 'Skin Focus', category: 'Clean Beauty' },
    { id: 8, src: '/portfolio/bridal_1.png', alt: 'Bridal Detail', category: 'Novias' },
];

const categories = ['Todos', 'Clean Beauty', 'Editorial', 'Novias'];

const PortfolioGrid = ({ limit }) => {
    const [activeFilter, setActiveFilter] = useState('Todos');
    const revealRef = useScrollReveal();

    const displayItems = limit ? portfolioItems.slice(0, limit) : portfolioItems;

    const filteredItems = activeFilter === 'Todos'
        ? displayItems
        : displayItems.filter(item => item.category === activeFilter);

    return (
        <section className="portfolio-section" ref={revealRef}>
            <div className="portfolio-filters">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                        onClick={() => setActiveFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="portfolio-grid grid-masonry">
                {filteredItems.map(item => (
                    <div key={item.id} className="portfolio-item group">
                        <img src={item.src} alt={item.alt} loading="lazy" />
                        <div className="portfolio-overlay">
                            <span className="portfolio-category-tag">{item.category}</span>
                            <span className="portfolio-view-icon">🔍</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PortfolioGrid;
