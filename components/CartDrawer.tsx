'use client';

import { useCart } from '@/utils/cartStore';

export default function CartDrawer() {
    const { cart, getTotal, clearCart } = useCart();

    const handleCloseDrawer = () => {
        const drawer = document.getElementById('cartDrawer');
        if (drawer) {
            drawer.classList.remove('open');
        }
    };
    
    // Placeholder function to open the checkout modal
    const handleCheckoutClick = () => {
        const modal = document.getElementById('checkoutModal');
        if (modal) {
            modal.style.display = 'flex';
        }
        handleCloseDrawer(); // Close the drawer when opening the modal
    };

    return (
        <div id="cartDrawer" className="cart-drawer">
            <h2>Your Cart</h2>
            <div id="cartItems">
                {cart.length === 0 ? (
                    <p style={{ textAlign: 'center', marginTop: '20px', color: '#666' }}>Your cart is empty.</p>
                ) : (
                    cart.map(item => (
                        <div className="cart-item" key={item.id}>
                            <img src={item.image} className="cart-img" alt={item.name} />
                            <div className="cart-info">
                                <p className="cart-name">{item.name}</p>
                                {/* NOTE: In a real app, you would include the QuantityCounter here for in-drawer editing */}
                                <p className="cart-qty">Qty: {item.quantity}</p>
                            </div>
                            <p className="cart-price">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))
                )}
            </div>
            
            <div className="cart-footer">
                <span>Total: $<span id="cartTotal">{getTotal().toFixed(2)}</span></span>
                <button 
                    id="checkoutBtn" 
                    onClick={handleCheckoutClick}
                    disabled={cart.length === 0}>
                    Checkout
                </button>
            </div>
            <span id="closeDrawer" className="close-drawer" onClick={handleCloseDrawer}>×</span>
        </div>
    );
}