'use client';
import { useCart } from '@/utils/cartStore';
import QuantityCounter from './QuantityCounter';

// Re-use the Product type defined in app/page.tsx or define it separately in a types file
type Product = {
    id: string;
    name: string;
    price: number;
    description: string;
    stock: number;
    maxStock: number;
    imageUrl: string;
};

export default function ProductCard({ product }: { product: Product }) {
    const { addToCart, cart } = useCart();
    const itemInCart = cart.find(i => i.id === product.id);
    const isOutOfStock = product.stock === 0;

    const stockPercentage = (product.stock / product.maxStock) * 100;

    const handleAddToCart = () => {
        if (!isOutOfStock) {
            addToCart({ 
                id: product.id, 
                name: product.name, 
                price: product.price, 
                image: product.imageUrl 
            });
        }
    };

    return (
        <div className="product-card fade-in">
            {isOutOfStock && <div className="stock-out">SOLD OUT</div>}
            
            {product.stock > 0 && product.stock <= 5 && <div className="urgency-badge">Only {product.stock} Left!</div>}
            <div className="limited-badge">Limited Edition</div>

            <div className="product-image"
                style={{ backgroundImage: `url('${product.imageUrl}')` }}>
            </div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-price">${product.price.toFixed(2)}</div>

                <div className={`stock-info ${product.stock <= 5 ? 'stock-low' : ''} ${isOutOfStock ? 'stock-out' : ''}`}>
                    <span>{isOutOfStock ? 'Out of stock' : `${product.stock} left in stock`}</span>
                    <div className="stock-bar">
                        <div className="stock-level" style={{ width: `${stockPercentage}%` }}></div>
                    </div>
                </div>

                {/* Conditional Rendering based on stock and cart status */}
                {isOutOfStock ? (
                    <button className="btn" disabled>Out of Stock</button>
                ) : itemInCart ? (
                    <QuantityCounter itemId={product.id} initialQuantity={itemInCart.quantity} />
                ) : (
                    <button 
                        className="btn add-to-cart" 
                        data-id={product.id}
                        data-name={product.name}
                        data-price={product.price}
                        onClick={handleAddToCart}>
                        Add to Cart
                    </button>
                )}
            </div>
        </div>
    );
}