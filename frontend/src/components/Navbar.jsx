import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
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
import BrandLogo from './BrandLogo';
import MegaMenu from './MegaMenu';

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

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    return (
        <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-black/5' : 'bg-[#fffdfa]/92 border-b border-[#eadfbd]'}`}>
            <div className="luxury-surface text-white text-xs py-2 text-center font-medium tracking-[0.16em] uppercase">
                Livraison offerte des 200 MAD - Selection authentique - Conseil client 7j/7
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-4 h-16">
                    <Link to="/" className="flex items-center gap-2 shrink-0">
                        <BrandLogo size="sm" />
                    </Link>

                    <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
                        <div className="relative w-full">
                            <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Rechercher un produit, marque..."
                                className="w-full pl-10 pr-4 py-2.5 bg-[#fffdfa] border border-[#e7dcc0] rounded-xl text-sm shadow-sm shadow-gray-900/5 focus:outline-none focus:ring-2 focus:ring-[#d6b24c]/20 focus:border-[#b88900] transition-all" />
                        </div>
                    </form>

                    <div className="flex items-center gap-1 ml-auto">
                        <Link to="/wishlist" className="relative p-2 rounded-xl hover:bg-[#f6efe0] transition-colors">
                            <FavoriteIcon sx={{ fontSize: 20 }} className="text-gray-600" />
                            {wishlist.length > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{wishlist.length}</span>
                            )}
                        </Link>

                        <Link to="/cart" className="relative p-2 rounded-xl hover:bg-[#f6efe0] transition-colors">
                            <ShoppingCartIcon sx={{ fontSize: 20 }} className="text-gray-600" />
                            {cartCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-green-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{cartCount}</span>
                            )}
                        </Link>

                        {user ? (
                            <div className="relative" ref={userMenuRef}>
                                <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center gap-2 pl-2 pr-3 py-2 rounded-xl hover:bg-[#f6efe0] transition-colors">
                                    <div className="w-7 h-7 bg-gradient-to-br from-gray-950 to-green-900 rounded-full flex items-center justify-center text-white text-xs font-bold ring-1 ring-[#d6b24c]/40">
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
                            <Link to="/login" className="ml-1 px-4 py-2 luxury-button text-white text-sm font-semibold rounded-xl transition-colors">
                                Connexion
                            </Link>
                        )}

                        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-xl hover:bg-gray-100 transition-colors md:hidden ml-1">
                            {mobileOpen ? <CloseIcon sx={{ fontSize: 20 }} /> : <MenuIcon sx={{ fontSize: 20 }} />}
                        </button>
                    </div>
                </div>

                <MegaMenu />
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
                    <MegaMenu mobile />
                </div>
            )}
        </header>
    );
}
