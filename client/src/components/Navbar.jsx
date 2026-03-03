import { ShoppingCart, Search, Menu as MenuIcon } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = ({ cartCount, onCartClick }) => {
    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
            <div className="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between gap-8">
                {/* Logo */}
                <Link to="/" className="group">
                    <span className="text-4xl font-bold text-brand font-cursive transition-transform group-hover:scale-105 inline-block">
                        Pastry
                    </span>
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    {[
                        { name: 'Home', path: '/' },
                        { name: 'Menu', path: '/menu' },
                        { name: 'Contact', path: '/contact' }
                    ].map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-sm font-bold tracking-wide uppercase transition-colors ${isActive ? 'text-brand' : 'text-stone-500 hover:text-brand'
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={onCartClick}
                        className="relative p-3 bg-stone-50 hover:bg-stone-100 rounded-2xl transition-all group"
                    >
                        <ShoppingCart className="w-6 h-6 text-stone-700 group-hover:text-brand" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-brand text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center ring-4 ring-white">
                                {cartCount}
                            </span>
                        )}
                    </button>
                    <button className="md:hidden p-3 bg-stone-50 hover:bg-stone-100 rounded-2xl">
                        <MenuIcon className="w-6 h-6 text-stone-700" />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
