// components/NewsletterSection.tsx
'use client';

import React from 'react';

export default function NewsletterSection() {
    
    const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        // Access the email input value
        const form = e.currentTarget;
        const input = form.querySelector('.newsletter-input') as HTMLInputElement;
        const email = input?.value;

        // Original script.js logic conversion
        if (email) {
            alert(`Thank you for subscribing with ${email}!`);
            form.reset();
        }
    };

    return (
        <section className="newsletter fade-in">
            <div className="container">
                <h2 className="section-title">Join Our Exclusive List</h2>
                <p>Be the first to know about new releases and special offers. We only send emails for important updates.</p>
                <form className="newsletter-form" onSubmit={handleFormSubmit}>
                    <input type="email" className="newsletter-input" placeholder="Your email address" required />
                    <button type="submit" className="newsletter-btn">Subscribe</button>
                </form>
            </div>
        </section>
    );
}