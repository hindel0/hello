import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import PersonIcon from '@mui/icons-material/Person';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LogoutIcon from '@mui/icons-material/Logout';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

const statusColors = {
  'delivered': 'bg-green-100 text-green-700',
  'Livré': 'bg-green-100 text-green-700',
  'pending': 'bg-blue-100 text-blue-700',
  'En cours': 'bg-blue-100 text-blue-700',
  'processing': 'bg-blue-100 text-blue-700',
  'shipped': 'bg-purple-100 text-purple-700',
  'Expédié': 'bg-purple-100 text-purple-700',
  'cancelled': 'bg-red-100 text-red-700',
  'Annulé': 'bg-red-100 text-red-700',
};

const statusLabels = {
  'delivered': 'Livré',
  'pending': 'En attente',
  'processing': 'En cours',
  'shipped': 'Expédié',
  'cancelled': 'Annulé',
};

function ProfileTab() {
  const { user, fetchMe } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.put('/auth/profile', { name: form.name, phone: form.phone, address: form.address });
      await fetchMe(); // refresh user data in context
      toast.success('Profil mis à jour !');
      setEditing(false);
    } catch {
      toast.error('Erreur lors de la mise à jour');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { label: 'Nom complet', field: 'name', editable: true },
    { label: 'Email', field: 'email', editable: false },
    { label: 'Téléphone', field: 'phone', editable: true, placeholder: '+212 6XX-XXXXXX' },
    { label: 'Adresse', field: 'address', editable: true, placeholder: '123 Rue Hassan II, Casablanca' },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-gray-900">Informations personnelles</h3>
          <button onClick={() => editing ? setEditing(false) : setEditing(true)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-all ${editing ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>
            {editing
              ? <><CloseIcon sx={{ fontSize: 14 }} /> Annuler</>
              : <><EditIcon sx={{ fontSize: 14 }} /> Modifier</>}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {fields.map(f => (
            <div key={f.field} className={f.field === 'address' ? 'sm:col-span-2' : ''}>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{f.label}</label>
              {editing && f.editable ? (
                <input
                  value={form[f.field]}
                  onChange={e => setForm(prev => ({ ...prev, [f.field]: e.target.value }))}
                  placeholder={f.placeholder || ''}
                  className="mt-1 w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400"
                />
              ) : (
                <p className="mt-1 text-sm font-medium text-gray-900">{form[f.field] || '—'}</p>
              )}
            </div>
          ))}
        </div>
        {editing && (
          <button onClick={handleSave} disabled={loading}
            className="mt-5 flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors disabled:bg-gray-300">
            {loading
              ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              : <><CheckIcon sx={{ fontSize: 16 }} /> Sauvegarder</>}
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
        <h3 className="font-bold text-gray-900 mb-4">Sécurité du compte</h3>
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div>
            <p className="text-sm font-semibold text-gray-900">Mot de passe</p>
            <p className="text-xs text-gray-500">••••••••••••</p>
          </div>
          <button className="px-3 py-1.5 text-sm text-green-600 font-semibold bg-green-50 rounded-xl hover:bg-green-100 transition-colors">
            Modifier
          </button>
        </div>
      </div>
    </div>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my')
      .then(({ data }) => setOrders(data.orders || []))
      .catch(() => {
        // Fallback mock data if API unavailable
        setOrders([
          { _id: 'mock1', createdAt: new Date().toISOString(), total: 209, status: 'delivered', items: [1, 2, 3] },
          { _id: 'mock2', createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), total: 189, status: 'processing', items: [1, 2] },
        ]);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 animate-pulse">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-xl" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-100 rounded w-32" />
                <div className="h-3 bg-gray-100 rounded w-24" />
              </div>
              <div className="h-4 bg-gray-100 rounded w-20" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📦</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Aucune commande</h3>
        <p className="text-gray-500 mb-6">Vous n'avez pas encore passé de commande.</p>
        <Link to="/products" className="px-5 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors">
          Commencer mes achats
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map(order => {
        const statusKey = order.status;
        const statusLabel = statusLabels[statusKey] || statusKey;
        const colorClass = statusColors[statusKey] || 'bg-gray-100 text-gray-600';
        const date = new Date(order.createdAt).toLocaleDateString('fr-FR');
        const itemCount = Array.isArray(order.items) ? order.items.length : 0;

        return (
          <div key={order._id} className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 flex items-center gap-4">
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center shrink-0">
              <Inventory2Icon sx={{ fontSize: 24 }} className="text-green-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-bold text-gray-900 text-sm">#{order._id?.slice(-6).toUpperCase()}</p>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colorClass}`}>{statusLabel}</span>
              </div>
              <p className="text-xs text-gray-400">{itemCount} article(s) · {date}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="font-bold text-gray-900">{order.total?.toFixed(2)} MAD</p>
              <button className="text-xs text-green-600 hover:text-green-700 font-medium mt-1 flex items-center gap-1 ml-auto">
                Détails <ChevronRightIcon sx={{ fontSize: 12 }} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function WishlistTab() {
  const { wishlist } = useWishlist();
  if (wishlist.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">💝</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Votre liste de souhaits est vide</h3>
        <p className="text-gray-500 mb-6">Ajoutez des produits à vos favoris !</p>
        <Link to="/products" className="px-5 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors">Explorer les produits</Link>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {wishlist.map(p => <ProductCard key={p._id} product={p} />)}
    </div>
  );
}

const tabs = [
  { id: 'profile', label: 'Profil', Icon: PersonIcon, component: ProfileTab },
  { id: 'orders', label: 'Commandes', Icon: Inventory2Icon, component: OrdersTab },
  { id: 'wishlist', label: 'Favoris', Icon: FavoriteIcon, component: WishlistTab },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedTab = searchParams.get('tab');
  const activeTab = tabs.some(item => item.id === requestedTab) ? requestedTab : 'profile';
  const navigate = useNavigate();
  const ActiveComponent = tabs.find(t => t.id === activeTab)?.component || ProfileTab;

  const handleTabChange = (tabId) => {
    setSearchParams(tabId === 'profile' ? {} : { tab: tabId });
  };

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <div className="min-h-screen bg-gray-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 sticky top-24">
              <div className="flex flex-col items-center text-center mb-5 pb-5 border-b border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-2xl flex items-center justify-center text-white text-2xl font-black mb-3">
                  {user?.name?.[0]?.toUpperCase()}
                </div>
                <p className="font-bold text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-400">{user?.email}</p>
                {user?.phone && (
                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                    <PhoneIcon sx={{ fontSize: 12 }} /> {user.phone}
                  </div>
                )}
              </div>
              <nav className="space-y-1">
                {tabs.map(tab => (
                  <button key={tab.id} onClick={() => handleTabChange(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-green-50 text-green-700' : 'text-gray-600 hover:bg-gray-50'}`}>
                    <tab.Icon sx={{ fontSize: 16 }} />
                    {tab.label}
                    {activeTab === tab.id && <ChevronRightIcon sx={{ fontSize: 16 }} className="ml-auto" />}
                  </button>
                ))}
                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all mt-2">
                  <LogoutIcon sx={{ fontSize: 16 }} /> Déconnexion
                </button>
              </nav>
            </div>
          </aside>

          <main className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-black text-gray-900">{tabs.find(t => t.id === activeTab)?.label}</h1>
            </div>
            <ActiveComponent />
          </main>
        </div>
      </div>
    </div>
  );
}
