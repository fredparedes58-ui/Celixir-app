import { useEffect, useState } from 'react';
import './LuminousBackground.css';

const LuminousBackground = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY,
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="luminous-container">
            <div className="luminous-orb orb-1"></div>
            <div className="luminous-orb orb-2"></div>
            <div
                className="luminous-orb orb-interactive"
                style={{
                    transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
                }}
            ></div>
            <div className="noise-overlay"></div>
        </div>
    );
};

export default LuminousBackground;
