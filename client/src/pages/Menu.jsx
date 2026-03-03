import { useState } from 'react';
import ProductGrid from '../components/ProductGrid';

const Menu = ({ products, addToCart, loading }) => {
    const [activeTab, setActiveTab] = useState('Coffee');

    const filteredProducts = products.filter(product => {
        if (activeTab === 'Coffee') {
            return product.category === 'Coffee' || product.category === 'Drinks';
        } else {
            return product.category === 'Pastries' || product.category === 'Cakes' || product.category === 'Bread';
        }
    });

    return (
        <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
            <h1 className="text-5xl font-black text-primary mb-12 text-center">Our Menu</h1>

            {/* Tabs */}
            <div className="flex justify-center mb-16">
                <div className="bg-stone-100 p-1.5 rounded-2xl flex gap-2">
                    {['Coffee', 'Desserts'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-12 py-3 rounded-xl font-bold transition-all ${activeTab === tab
                                    ? 'bg-brand text-white shadow-md'
                                    : 'text-stone-500 hover:text-stone-800'
                                }`}
                        >
                            {tab === 'Coffee' ? 'Drinks & Coffee' : 'Pastries & Cakes'}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand"></div>
                </div>
            ) : (
                <ProductGrid products={filteredProducts} addToCart={addToCart} />
            )}
        </div>
    );
};

export default Menu;
