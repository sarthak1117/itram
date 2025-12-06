'use client';
import { useCart } from '@/utils/cartStore';

type QuantityCounterProps = {
    itemId: string;
    initialQuantity: number; // Used for initial render, state handled by cartStore
};

export default function QuantityCounter({ itemId, initialQuantity }: QuantityCounterProps) {
    // We use the cart store functions, not local state, for +/- logic
    const { updateQuantity, removeFromCart, cart } = useCart();
    
    // Find the current quantity from the store state
    const currentItem = cart.find(i => i.id === itemId);
    const quantity = currentItem ? currentItem.quantity : 0;

    const handleMinus = () => {
        if (quantity === 1) {
            // If quantity is 1, removing should take it out of the cart
            removeFromCart(itemId);
        } else if (quantity > 1) {
            // Decrement quantity
            updateQuantity(itemId, -1);
        }
    };

    const handlePlus = () => {
        // Increment quantity
        updateQuantity(itemId, 1);
    };

    // If the item somehow disappears from the cart (e.g., cleared by checkout), don't render this.
    if (quantity === 0) return null;

    return (
        <div className="counter-box" data-id={itemId}>
            <button className="minus" onClick={handleMinus}>-</button>
            <span className="counter-number">{quantity}</span>
            <button className="plus" onClick={handlePlus}>+</button>
        </div>
    );
}