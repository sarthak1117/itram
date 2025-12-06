// components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
    return (
        <footer>
            <div className="container fade-in">
                <div className="footer-grid">
                    <div className="footer-column">
                        <h3>ITRAM</h3>
                        <p>Crafting exceptional fragrances with rare ingredients and artisanal expertise since 2023.</p>
                        <div className="social-links">
                            <Link href="#"><i className="fab fa-instagram"></i></Link>
                            <Link href="#"><i className="fab fa-tiktok"></i></Link>
                        </div>
                    </div>
                    <div className="footer-column">
                        <h3>Shop</h3>
                        <ul>
                            <li><Link href="#">All Perfumes</Link></li>
                            <li><Link href="#">New Arrivals</Link></li>
                            <li><Link href="#">Best Sellers</Link></li>
                            <li><Link href="#">Gift Sets</Link></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Help</h3>
                        <ul>
                            <li><Link href="#">Shipping & Returns</Link></li>
                            <li><Link href="#">FAQ</Link></li>
                            <li><Link href="#contact">Contact Us</Link></li>
                            <li><Link href="#">Privacy Policy</Link></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Contact</h3>
                        <ul>
                            <li><i className="fas fa-envelope"></i> hello@itram.com</li>
                            <li><i className="fas fa-phone"></i> +91 </li>
                            <li><i className="fas fa-map-marker-alt"></i> New Delhi, India</li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    <p>© 2023 Itram Perfumes. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}