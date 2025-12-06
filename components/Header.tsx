'use client';

import Link from 'next/link';
import { useCart } from '@/utils/cartStore'; 
import { useState } from 'react';

export default function Header() {
    const { getCartCount } = useCart();
    // Assuming a global state or prop passing mechanism for opening the drawer
    // For simplicity, we'll use a placeholder function here:
    const handleCartIconClick = () => {
        const drawer = document.getElementById('cartDrawer');
        if (drawer) {
            drawer.classList.add('open');
        }
    };

    return (
        <header className="fade-in">
            <div className="container header-container">
                <Link href="/" className="logo">
                    <i className="fas fa-wind"></i>
                    ITRAM
                </Link>
                
                <nav>
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="#products">Perfumes</Link></li>
                        <li><Link href="#about">About</Link></li>
                        <li><Link href="#contact">Contact</Link></li>
                    </ul>
                </nav>
                
                <div className="header-actions">
                    <div className="cart-icon" onClick={handleCartIconClick}>
                        <i className="fas fa-shopping-bag"></i>
                        <span className="cart-count">{getCartCount()}</span>
                    </div>
                </div>
            </div>
        </header>
    );
}