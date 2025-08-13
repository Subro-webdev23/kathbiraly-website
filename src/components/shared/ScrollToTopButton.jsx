import { ArrowUp } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled up to a certain amount
    const toggleVisibility = () => {
        if (window.pageYOffset > 300) { // Show button after scrolling 300px down
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Scroll the page to the top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth" // Smooth scrolling
        });
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => {
            window.removeEventListener("scroll", toggleVisibility);
        };
    }, []);
    return (
        <button
            onClick={scrollToTop}
            className={`
        fixed bottom-22 right-9 p-3 rounded-full bg-orange-500 text-white shadow-lg
        hover:bg-orange-600 transition-all duration-300 z-50
        ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}
        transform origin-bottom-right
      `}
            aria-label="Scroll to top"
        >
            <ArrowUp size={24} />
        </button>
    );
};

export default ScrollToTopButton;