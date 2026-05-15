import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import api from '../lib/api';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AddIcon from '@mui/icons-material/Add';

export default function Navbar() {
    const { user, logout, isAdmin } = useAuth();
    const { cartCount } = useCart();
    const { wishlist } = useWishlist();
    const navigate = useNavigate();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [categories, setCategories] = useState([]);
    const userMenuRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMobileOpen(false);
    }, [location]);

    useEffect(() => {
        api.get('/categories')
            .then(({ data }) => setCategories(data?.categories || []))
            .catch(() => setCategories([]));
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    return (
        <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md shadow-black/5' : 'bg-white border-b border-gray-100'}`}>
            <div className="bg-green-600 text-white text-xs py-2 text-center font-medium tracking-wide">
                Livraison gratuite des 200 MAD - Paiement 100% securise - Support 24/7
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4 h-16">
                    <Link to="/" className="flex items-center gap-2 shrink-0">
                        <div className="w-9 h-9 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center shadow-lg shadow-green-200">
                            <AddIcon sx={{ fontSize: 20, color: 'white' }} />
                        </div>
                        <div className="hidden sm:block">
                            <span className="text-[#ffc800] font-black text-lg tracking-tight">Gold</span>
                            <span className="text-green-600 font-black text-lg tracking-tight">Pharma</span>
                        </div>
                    </Link>

                    <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
                        <div className="relative w-full">
                            <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Rechercher un produit, marque..."
                                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-all" />
                        </div>
                    </form>

                    <div className="flex items-center gap-1 ml-auto">
                        <Link to="/wishlist" className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
                            <FavoriteIcon sx={{ fontSize: 20 }} className="text-gray-600" />
                            {wishlist.length > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{wishlist.length}</span>
                            )}
                        </Link>

                        <Link to="/cart" className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
                            <ShoppingCartIcon sx={{ fontSize: 20 }} className="text-gray-600" />
                            {cartCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-green-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{cartCount}</span>
                            )}
                        </Link>

                        {user ? (
                            <div className="relative" ref={userMenuRef}>
                                <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center gap-2 pl-2 pr-3 py-2 rounded-xl hover:bg-gray-100 transition-colors">
                                    <div className="w-7 h-7 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                        {user.name?.[0]?.toUpperCase()}
                                    </div>
                                    <span className="hidden sm:block text-sm font-medium text-gray-700">{user.name?.split(' ')[0]}</span>
                                    <KeyboardArrowDownIcon sx={{ fontSize: 16 }} className={`text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {userMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 py-2 z-50">
                                        <div className="px-4 py-3 border-b border-gray-100">
                                            <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                        <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors">
                                            <PersonIcon sx={{ fontSize: 16 }} /> Mon compte
                                        </Link>
                                        <Link to="/dashboard?tab=orders" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors">
                                            <Inventory2Icon sx={{ fontSize: 16 }} /> Mes commandes
                                        </Link>
                                        {isAdmin && (
                                            <Link to="/admin" className="flex items-center gap-3 px-4 py-2.5 text-sm text-green-600 hover:bg-green-50 font-medium transition-colors">
                                                <DashboardIcon sx={{ fontSize: 16 }} /> Admin Dashboard
                                            </Link>
                                        )}
                                        <div className="border-t border-gray-100 mt-1">
                                            <button onClick={logout} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                                                <LogoutIcon sx={{ fontSize: 16 }} /> Deconnexion
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="ml-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm shadow-green-200">
                                Connexion
                            </Link>
                        )}

                        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-xl hover:bg-gray-100 transition-colors md:hidden ml-1">
                            {mobileOpen ? <CloseIcon sx={{ fontSize: 20 }} /> : <MenuIcon sx={{ fontSize: 20 }} />}
                        </button>
                    </div>
                </div>

                <nav className="hidden md:flex items-center gap-0 h-11 border-t border-gray-50">
                    {categories.map(cat => (
                        <div key={cat._id} className="group relative h-full">
                            <Link to={`/products?category=${cat._id}`}
                                className="px-4 h-full flex items-center gap-1 text-sm text-gray-600 hover:text-green-600 hover:bg-green-50/60 font-medium transition-colors rounded-lg">
                                {cat.name}
                                {cat.subCategories?.length > 0 && <KeyboardArrowDownIcon sx={{ fontSize: 14 }} />}
                            </Link>
                            {cat.subCategories?.length > 0 && (
                                <div className="invisible absolute left-0 top-full z-50 min-w-56 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl shadow-black/10 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                                    {cat.subCategories.map(subCategory => (
                                        <Link key={subCategory._id} to={`/products?subCategory=${subCategory._id}`}
                                            className="block px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-green-50 hover:text-green-600">
                                            {subCategory.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    <Link to="/products" className="ml-auto px-4 h-full flex items-center text-sm text-green-600 font-semibold hover:text-green-700 transition-colors">Promo</Link>
                </nav>
            </div>

            {mobileOpen && (
                <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4">
                    <form onSubmit={handleSearch} className="pt-4 pb-3">
                        <div className="relative">
                            <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Rechercher..."
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30" />
                        </div>
                    </form>
                    <div className="grid grid-cols-1 gap-2">
                        {categories.map(cat => (
                            <div key={cat._id} className="rounded-xl bg-gray-50 p-2">
                                <Link to={`/products?category=${cat._id}`}
                                    className="block px-2 py-1 text-sm text-gray-700 hover:text-green-600 font-semibold transition-colors">
                                    {cat.name}
                                </Link>
                                {cat.subCategories?.map(subCategory => (
                                    <Link key={subCategory._id} to={`/products?subCategory=${subCategory._id}`}
                                        className="block px-2 py-1 text-xs text-gray-500 hover:text-green-600 transition-colors">
                                        {subCategory.name}
                                    </Link>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
