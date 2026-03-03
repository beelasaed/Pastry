import { X, Plus, Minus, ShoppingBag } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, cart, updateQuantity, removeFromCart }) => {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] overflow-hidden">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
                <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
                    {/* Header */}
                    <div className="px-6 py-8 border-b border-stone-100 flex items-center justify-between">
                        <h2 className="text-2xl font-black text-primary flex items-center gap-3">
                            <ShoppingBag className="w-6 h-6 text-brand" />
                            Your Bag
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-stone-50 rounded-xl transition-colors"
                        >
                            <X className="w-6 h-6 text-stone-400" />
                        </button>
                    </div>

                    {/* Items */}
                    <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
                        {cart.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-stone-400 mb-6">Your bag is empty.</p>
                                <button
                                    onClick={onClose}
                                    className="text-brand font-bold hover:underline"
                                >
                                    Start adding treats
                                </button>
                            </div>
                        ) : (
                            cart.map((item) => (
                                <div key={item._id} className="flex gap-4">
                                    <div className="w-20 h-20 bg-stone-100 rounded-2xl overflow-hidden flex-shrink-0">
                                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <div className="flex justify-between">
                                            <h4 className="font-bold text-primary uppercase text-sm">{item.name}</h4>
                                            <p className="font-black text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                                        </div>
                                        <p className="text-xs text-stone-400">{item.category}</p>

                                        <div className="flex items-center justify-between pt-2">
                                            <div className="flex items-center gap-3 bg-stone-50 rounded-lg p-1">
                                                <button
                                                    onClick={() => updateQuantity(item._id, -1)}
                                                    className="p-1 hover:bg-white rounded-md transition-shadow"
                                                >
                                                    <Minus className="w-3 h-3 text-stone-600" />
                                                </button>
                                                <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item._id, 1)}
                                                    className="p-1 hover:bg-white rounded-md transition-shadow"
                                                >
                                                    <Plus className="w-3 h-3 text-stone-600" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item._id)}
                                                className="text-[10px] font-bold text-stone-400 hover:text-red-500 uppercase tracking-widest transition-colors"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {cart.length > 0 && (
                        <div className="p-6 border-t border-stone-100 space-y-6">
                            <div className="flex justify-between items-end">
                                <span className="text-stone-400 font-medium lowercase italic">Subtotal</span>
                                <span className="text-3xl font-black text-primary">${total.toFixed(2)}</span>
                            </div>
                            <button className="w-full bg-brand text-white py-5 rounded-2xl font-bold text-lg hover:bg-primary transition-all active:scale-95 shadow-xl shadow-brand/20">
                                Checkout Now
                            </button>
                            <p className="text-center text-xs text-stone-400">
                                Shipping and taxes calculated at checkout.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CartDrawer;
