import { useEffect, useRef } from 'react';

const useScrollReveal = (options = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }) => {
    const elementsRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Optional: Stop observing once revealed
                    // observer.unobserve(entry.target);
                }
            });
        }, options);

        const currentElements = elementsRef.current;
        currentElements.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => {
            currentElements.forEach((el) => {
                if (el) observer.unobserve(el);
            });
        };
    }, [options]);

    const addToRef = (el) => {
        if (el && !elementsRef.current.includes(el)) {
            elementsRef.current.push(el);
            // Give initial state
            el.classList.add('reveal-element');
        }
    };

    return addToRef;
};

export default useScrollReveal;
