// components/ContactSection.tsx
export default function ContactSection() {
    return (
        <section id="contact" className="contact-section fade-in">
            <div className="container fade-in">
                <h2 className="section-title">Contact Us</h2>

                <p className="contact-text">
                    Have questions or need assistance? We’d love to help you.
                </p>

                <div className="contact-grid">
                    <div className="contact-card">
                        <h3>Email</h3>
                        <p>hello@itram.com</p>
                    </div>

                    <div className="contact-card">
                        <h3>Phone</h3>
                        <p>+91 9876543210</p>
                    </div>
                    <div className="contact-card contact-map-card">
                        <h3>Our Location</h3>
                        <iframe 
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224115.36666137016!2d77.06889995222617!3d28.527280343724125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b8d5cbd0d%3A0x661d6a5bbfcd508f!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1707921889846!5m2!1sen!2sin" 
                            width="100%" 
                            height="200" 
                            style={{ border: 0, borderRadius: '10px' }} 
                            allowFullScreen={false}
                            loading="lazy" 
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}