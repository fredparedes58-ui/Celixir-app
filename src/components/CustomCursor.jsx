import { useEffect, useState } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
            if (!isVisible) setIsVisible(true);
        };

        const handleMouseLeave = () => setIsVisible(false);
        const handleMouseEnter = () => setIsVisible(true);

        const handleInteractableEnter = () => setIsHovering(true);
        const handleInteractableLeave = () => setIsHovering(false);

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);
        document.addEventListener('mouseenter', handleMouseEnter);

        // Add listeners to interactable elements
        const interactables = document.querySelectorAll('button, a, .glow-card, input, [role="button"]');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', handleInteractableEnter);
            el.addEventListener('mouseleave', handleInteractableLeave);
        });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            document.removeEventListener('mouseenter', handleMouseEnter);

            interactables.forEach(el => {
                el.removeEventListener('mouseenter', handleInteractableEnter);
                el.removeEventListener('mouseleave', handleInteractableLeave);
            });
        };
    }, [isVisible]);

    // Don't render cursor on touch devices
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
        return null;
    }

    return (
        <>
            <div
                className={`custom-cursor-dot ${isVisible ? 'visible' : ''} ${isHovering ? 'hovering' : ''}`}
                style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
            />
            <div
                className={`custom-cursor-ring ${isVisible ? 'visible' : ''} ${isHovering ? 'hovering' : ''}`}
                style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
            />
        </>
    );
};

export default CustomCursor;
