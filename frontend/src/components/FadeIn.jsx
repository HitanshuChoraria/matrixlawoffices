import React, { useRef, useEffect, useState } from 'react';

const FadeIn = ({ children, delay = 0, direction = 'up', className = '' }) => {
    const [isVisible, setIsVisible] = useState(() => {
        if (typeof window === 'undefined') return true;
        if (!('IntersectionObserver' in window)) return true;
        return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
    });
    const domRef = useRef(null);

    useEffect(() => {
        if (isVisible) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const currentRef = domRef.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) observer.unobserve(currentRef);
            observer.disconnect();
        };
    }, [isVisible]);

    const getTransform = () => {
        if (!isVisible) {
            switch (direction) {
                case 'up': return 'translateY(30px)';
                case 'down': return 'translateY(-30px)';
                case 'left': return 'translateX(30px)';
                case 'right': return 'translateX(-30px)';
                default: return 'translateY(30px)';
            }
        }
        return 'translate(0)';
    };

    return (
        <div
            ref={domRef}
            className={className}
            style={{
                opacity: isVisible ? 1 : 0,
                transform: getTransform(),
                transition: `opacity 0.7s ease-out ${delay}s, transform 0.7s ease-out ${delay}s`,
                willChange: isVisible ? 'auto' : 'opacity, transform',
            }}
        >
            {children}
        </div>
    );
};

export default FadeIn;
