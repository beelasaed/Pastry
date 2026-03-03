import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import CartDrawer from './components/CartDrawer';

function App() {
    const [cart, setCart] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('/api/products');
                const data = await res.json();
                setProducts(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching products:', err);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item._id === product._id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true); // Open cart when adding item
    };

    const updateQuantity = (productId, delta) => {
        setCart((prevCart) =>
            prevCart.map((item) => {
                if (item._id === productId) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };

    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter((item) => item._id !== productId));
    };

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <Router>
            <div className="min-h-screen bg-secondary flex flex-col pt-24">
                <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

                <CartDrawer
                    isOpen={isCartOpen}
                    onClose={() => setIsCartOpen(false)}
                    cart={cart}
                    updateQuantity={updateQuantity}
                    removeFromCart={removeFromCart}
                />

                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<Home products={products} addToCart={addToCart} loading={loading} />} />
                        <Route path="/menu" element={<Menu products={products} addToCart={addToCart} loading={loading} />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>

                <footer className="bg-primary text-secondary/60 py-12 mt-auto">
                    <div className="max-w-7xl mx-auto px-4 text-center">
                        <p className="text-4xl font-bold text-secondary mb-4 font-cursive">Pastry</p>
                        <p>© 2026 Pastry Artisan Bakery. All rights reserved.</p>
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;
