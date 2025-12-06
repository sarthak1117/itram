// components/TestimonialsSection.tsx
export default function TestimonialsSection() {
    return (
        <section className="testimonials fade-in">
            <div className="container">
                {/* Style attribute from HTML converted to JSX style object */}
                <h2 className="section-title" style={{ color: 'var(--light)' }}>What Our Customers Say</h2>
                <div className="testimonial-grid">
                    <div className="testimonial-card">
                        <p className="testimonial-text">"The Midnight Oud fragrance is absolutely captivating. I've received so many compliments since I started wearing it. The limited edition aspect makes it feel even more special."</p>
                        <p className="testimonial-author">- Sarah J.</p>
                    </div>
                    <div className="testimonial-card">
                        <p className="testimonial-text">"I was hesitant at first due to the price, but the quality is exceptional. The scent lasts all day and the packaging is luxurious. Definitely worth the investment."</p>
                        <p className="testimonial-author">- Michael T.</p>
                    </div>
                    <div className="testimonial-card">
                        <p className="testimonial-text">"Ocean Breeze is my new signature scent. It's fresh but sophisticated. I love that Itram focuses on limited batches - it makes each purchase feel exclusive."</p>
                        <p className="testimonial-author">- Jessica L.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}