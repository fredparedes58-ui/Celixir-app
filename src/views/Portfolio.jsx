import ProfileHeader from '../components/ProfileHeader';
import StoryHighlights from '../components/StoryHighlights';
import PortfolioGrid from '../components/PortfolioGrid';
import useScrollReveal from '../hooks/useScrollReveal';

const Portfolio = () => {
    const revealRef = useScrollReveal();

    return (
        <div className="view-container portfolio-view">
            <div ref={revealRef}>
                <ProfileHeader />
            </div>
            <div ref={revealRef}>
                <StoryHighlights />
            </div>
            <div ref={revealRef}>
                <PortfolioGrid />
            </div>
        </div>
    );
};

export default Portfolio;
