'use client';

import { useCart } from '@/utils/cartStore';

export default function CheckoutModal() {
    const { clearCart } = useCart();
    
    const handleCloseModal = () => {
        const modal = document.getElementById('checkoutModal');
        if (modal) modal.style.display = 'none';
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // --- Original script.js logic conversion ---
        alert('Thank you for your order!');
        clearCart(); // Clear the cart state
        
        const modal = document.getElementById('checkoutModal');
        if (modal) modal.style.display = 'none';
        
        // Reset form (using a native form reset)
        (e.target as HTMLFormElement).reset();
        // ------------------------------------------
    };
    
    // Logic for clicking outside the modal
    const handleOutsideClick = (event: React.MouseEvent) => {
        if ((event.target as HTMLElement).id === 'checkoutModal') {
            handleCloseModal();
        }
    };

    return (
        <div className="modal" id="checkoutModal" onClick={handleOutsideClick}>
            <div className="modal-content">
                <span className="close-modal" onClick={handleCloseModal}>×</span>
                <h2 className="modal-title">Complete Your Order</h2>
                <form id="checkoutForm" onSubmit={handleFormSubmit}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input type="text" className="form-input" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input type="email" className="form-input" required />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Shipping Address</label>
                        <textarea className="form-input" rows={3} required></textarea>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Payment Method</label>
                        <select className="form-input" required>
                            <option value="">Select payment method</option>
                            <option value="credit">Credit Card</option>
                            <option value="paypal">PayPal</option>
                        </select>
                    </div>
                    <button type="submit" className="btn" style={{ width: '100%' }}>Place Order</button>
                </form>
            </div>
        </div>
    );
}