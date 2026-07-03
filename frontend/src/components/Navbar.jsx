import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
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
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import BrandLogo from './BrandLogo';
import MegaMenu from './MegaMenu';

export default function Navbar() {
    const { settings } = useSettings();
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
            navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery('');
        }
    };

    return (
        <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'glass shadow-lg shadow-rose-200/25' : 'border-b border-pink-100 bg-[#fff7fb]/96'}`}>
            <div className="luxury-surface px-3 py-2 text-center text-[10px] font-bold uppercase tracking-[0.08em] text-white sm:text-xs sm:tracking-[0.16em]">
                Livraison offerte dès {settings.freeShippingFrom} MAD - Sélection authentique - Conseil client 7j/7
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 min-w-0 items-center gap-2 sm:gap-4">
                    <Link to="/" className="flex items-center gap-2 shrink-0">
                        <BrandLogo size="sm" />
                    </Link>

                    <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden md:flex">
                        <div className="relative w-full">
                            <button
                                type="submit"
                                aria-label="Rechercher"
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c44473] transition-colors hover:text-[#172033]"
                            >
                                <SearchIcon sx={{ fontSize: 16 }} />
                            </button>
                            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Rechercher un produit, marque..."
                                className="premium-input w-full rounded-2xl border py-2.5 pl-10 pr-4 text-sm transition-all focus:outline-none" />
                        </div>
                    </form>

                    <div className="ml-auto flex min-w-0 items-center gap-1">
                        <Link to="/espace-pro" className="hidden rounded-2xl px-3 py-2 text-sm font-bold text-[#7f294c] transition-colors hover:bg-white hover:text-[#0f8a6a] lg:inline-flex">
                            Espace Pro
                        </Link>

                        <Link to="/wishlist" className="relative rounded-2xl p-2 transition-colors hover:bg-white">
                            <FavoriteIcon sx={{ fontSize: 20 }} className="text-[#7f294c]" />
                            {wishlist.length > 0 && (
                                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#ff6f61] text-[10px] font-bold text-white">{wishlist.length}</span>
                            )}
                        </Link>

                        <Link to="/cart" className="relative rounded-2xl p-2 transition-colors hover:bg-white">
                            <ShoppingCartIcon sx={{ fontSize: 20 }} className="text-[#7f294c]" />
                            {cartCount > 0 && (
                                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white">{cartCount}</span>
                            )}
                        </Link>

                        {user ? (
                            <div className="relative" ref={userMenuRef}>
                                <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center gap-2 rounded-2xl py-2 pl-2 pr-3 transition-colors hover:bg-white">
                                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#ef7fa6] to-[#ff7f6e] text-xs font-bold text-white ring-2 ring-white">
                                        {user.name?.[0]?.toUpperCase()}
                                    </div>
                                    <span className="hidden sm:block text-sm font-medium text-gray-700">{user.name?.split(' ')[0]}</span>
                                    <KeyboardArrowDownIcon sx={{ fontSize: 16 }} className={`text-gray-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {userMenuOpen && (
                                    <div className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-pink-100 bg-white py-2 shadow-xl shadow-rose-200/30">
                                        <div className="border-b border-pink-100 px-4 py-3">
                                            <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                                            <p className="text-xs text-gray-500">{user.email}</p>
                                        </div>
                                        <Link to="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-pink-50 hover:text-green-600">
                                            <PersonIcon sx={{ fontSize: 16 }} /> Mon compte
                                        </Link>
                                        <Link to="/dashboard?tab=orders" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-pink-50 hover:text-green-600">
                                            <Inventory2Icon sx={{ fontSize: 16 }} /> Mes commandes
                                        </Link>
                                        <Link to="/espace-pro" className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-pink-50 hover:text-green-600">
                                            <BusinessCenterIcon sx={{ fontSize: 16 }} /> Espace Pro
                                        </Link>
                                        {isAdmin && (
                                            <Link to="/admin" className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-green-600 transition-colors hover:bg-green-50">
                                                <DashboardIcon sx={{ fontSize: 16 }} /> Admin Dashboard
                                            </Link>
                                        )}
                                        <div className="mt-1 border-t border-pink-100">
                                            <button onClick={logout} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors">
                                                <LogoutIcon sx={{ fontSize: 16 }} /> Déconnexion
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link to="/login" className="luxury-button ml-1 rounded-2xl px-3 py-2 text-xs font-semibold text-white transition-colors sm:px-4 sm:text-sm">
                                Connexion
                            </Link>
                        )}

                        <button onClick={() => setMobileOpen(!mobileOpen)} className="ml-1 rounded-2xl p-2 transition-colors hover:bg-white md:hidden">
                            {mobileOpen ? <CloseIcon sx={{ fontSize: 20 }} /> : <MenuIcon sx={{ fontSize: 20 }} />}
                        </button>
                    </div>
                </div>

                <MegaMenu />
            </div>

            {mobileOpen && (
                <div className="max-h-[calc(100vh-6.5rem)] overflow-y-auto border-t border-pink-100 bg-[#fff7fb] px-4 pb-4 md:hidden">
                    <form onSubmit={handleSearch} className="pt-4 pb-3">
                        <div className="relative">
                            <button
                                type="submit"
                                aria-label="Rechercher"
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#c44473] transition-colors hover:text-[#172033]"
                            >
                                <SearchIcon sx={{ fontSize: 16 }} />
                            </button>
                            <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Rechercher..."
                                className="premium-input w-full rounded-2xl border py-3 pl-10 pr-4 text-sm focus:outline-none" />
                        </div>
                    </form>
                    <MegaMenu mobile />
                    <Link to="/espace-pro" className="mt-3 flex items-center justify-center rounded-2xl border border-pink-100 bg-white px-4 py-3 text-sm font-bold text-[#7f294c]">
                        Devenir Revendeur
                    </Link>
                </div>
            )}
        </header>
    );
}
