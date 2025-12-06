import ProductCard from './ProductCard';

type Product = {
    id: string;
    name: string;
    price: number;
    description: string;
    stock: number;
    maxStock: number;
    imageUrl: string;
};

export default function ProductGrid({ products }: { products: Product[] }) {
    return (
        <section id="products" className="fade-in">
            <div className="container fade-in">
                <h2 className="section-title fade-in">Our Exclusive Collection</h2>
                <div className="products-grid fade-in">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}