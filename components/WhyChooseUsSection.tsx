// components/WhyChooseUsSection.tsx
export default function WhyChooseUsSection() {
    return (
        <section className="why-choose-us fade-in">
            <div className="container">
                <h2 className="section-title">Why Choose ITRAM?</h2>

                <div className="why-grid">
                    <div className="why-card">
                        <i className="fas fa-gem"></i>
                        <h3>Premium Quality</h3>
                        <p>We use rare and luxurious ingredients to craft long-lasting fragrances.</p>
                    </div>

                    <div className="why-card">
                        <i className="fas fa-leaf"></i>
                        <h3>Natural Ingredients</h3>
                        <p>Every perfume is made with carefully sourced natural materials.</p>
                    </div>

                    <div className="why-card">
                        <i className="fas fa-box-open"></i>
                        <h3>Exclusive Editions</h3>
                        <p>Our scents are produced in limited batches to maintain exclusivity.</p>
                    </div>

                    <div className="why-card">
                        <i className="fas fa-star"></i>
                        <h3>Top Rated</h3>
                        <p>Loved by thousands of customers for exceptional quality and luxury.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}