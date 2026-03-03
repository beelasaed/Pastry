import { Plus, Star } from 'lucide-react';

const ProductCard = ({ product, addToCart }) => {
    return (
        <div className="premium-card group">
            <div className="relative aspect-square overflow-hidden bg-stone-100">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur shadow-sm px-2 py-1 rounded-lg flex items-center gap-1">
                    <Star className="w-3 h-3 text-orange-500 fill-orange-500" />
                    <span className="text-[10px] font-bold">4.9</span>
                </div>
            </div>

            <div className="p-6 space-y-3">
                <div className="flex justify-between items-start gap-2">
                    <div>
                        <span className="text-[10px] font-bold text-orange-700 uppercase tracking-widest">{product.category}</span>
                        <h3 className="text-lg font-bold text-stone-900 group-hover:text-orange-900 transition-colors uppercase">{product.name}</h3>
                    </div>
                    <p className="text-xl font-black text-stone-900">${product.price.toFixed(2)}</p>
                </div>

                <p className="text-sm text-stone-500 line-clamp-2 leading-relaxed">
                    {product.description}
                </p>

                <button
                    onClick={() => addToCart(product)}
                    className="w-full flex items-center justify-center gap-2 bg-stone-50 text-stone-900 py-3 rounded-xl font-bold transition-all hover:bg-orange-950 hover:text-white active:scale-95"
                >
                    <Plus className="w-4 h-4" />
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
