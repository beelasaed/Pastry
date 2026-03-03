import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = ({ products, addToCart, loading }) => {
    const featuredProducts = products.slice(0, 4);

    return (
        <div>
            <Hero />
            <section className="max-w-7xl mx-auto px-4 py-20">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl font-bold text-primary mb-2">Featured Items</h2>
                        <p className="text-stone-500">Handpicked favorites from our kitchen</p>
                    </div>
                    <Link to="/menu" className="flex items-center gap-2 text-brand font-bold hover:underline">
                        Full Menu <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand"></div>
                    </div>
                ) : (
                    <ProductGrid products={featuredProducts} addToCart={addToCart} />
                )}
            </section>
        </div>
    );
};

export default Home;
