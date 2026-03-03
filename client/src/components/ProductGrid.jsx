import ProductCard from './ProductCard';

const ProductGrid = ({ products, addToCart }) => {
    if (products.length === 0) {
        return (
            <div className="text-center py-24 bg-stone-50 rounded-[40px] border-2 border-dashed border-stone-200">
                <p className="text-stone-400 text-lg">No treats found matching your search. Try something else!</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
                <ProductCard
                    key={product._id}
                    product={product}
                    addToCart={addToCart}
                />
            ))}
        </div>
    );
};

export default ProductGrid;
