'use client';

import { useEffect, useState } from 'react';
import { CartProvider } from '@/utils/cartStore';

// --- Small Client-Side Components (Logic from script.js) ---

const BackToTopBtn = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 300);
        };
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button 
            id="backToTopBtn" 
            onClick={scrollToTop} 
            style={{ display: isVisible ? "flex" : "none" }}>
            ↑
        </button>
    );
};

const DiscountPopup = () => {
    const [isOpen, setIsOpen] = useState(false);
    
    useEffect(() => {
        // Show after 4 seconds
        const timer = setTimeout(() => setIsOpen(true), 4000);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for subscribing! Your 10% discount has been applied.');
        setIsOpen(false);
    };

    if (!isOpen) return null;

    return (
        <div className="discount-popup" id="discountPopup" style={{ display: 'flex' }}>
            <div className="popup-content">
                <span className="popup-close" id="popupClose" onClick={() => setIsOpen(false)}>×</span>
                <h2>Get 10% OFF!</h2>
                <p>Subscribe now and receive an instant discount on your first order.</p>
                <form className="popup-form" onSubmit={handleSubmit}>
                    <input type="email" placeholder="Enter your email" required />
                    <button type="submit">Get Discount</button>
                </form>
            </div>
        </div>
    );
};

// Simple placeholder for the chat widget
const ChatWidget = () => {
    // Implement chat logic here if needed
    return (
        <div id="chatWidget">
            <div id="chatBubble">💬</div>
            {/* <div id="chatWindow">...</div> */}
        </div>
    );
};

// --- Fade-In Logic ---
const useFadeInAnimation = () => {
    useEffect(() => {
        const fadeElements = document.querySelectorAll('.fade-in');
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target); // Stop observing once visible
                }
            });
        }, { threshold: 0.2 });
        
        fadeElements.forEach(el => observer.observe(el));
    }, []);
};


// --- Main Client Wrapper ---
export default function ClientWrapper({ children }: { children: React.ReactNode }) {
    useFadeInAnimation();

    return (
        <CartProvider>
            {children}
            <BackToTopBtn />
            <DiscountPopup />
            <ChatWidget />
        </CartProvider>
    );
}