import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GroupIcon from '@mui/icons-material/Group';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LogoutIcon from '@mui/icons-material/Logout';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SettingsIcon from '@mui/icons-material/Settings';
import BarChartIcon from '@mui/icons-material/BarChart';
import CategoryIcon from '@mui/icons-material/Category';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import SellIcon from '@mui/icons-material/Sell';
import SearchIcon from '@mui/icons-material/Search';
import SaveIcon from '@mui/icons-material/Save';
import { useAuth } from '../../context/AuthContext';
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import AddProduct from '../../components/admin/AddProduct';
import TaxonomyManager from '../../components/admin/TaxonomyManager';
import BrandLogo from '../../components/BrandLogo';


const salesData = [
  { month: '1 Mai', sales: 2400, orders: 18 },
  { month: '5 Mai', sales: 3200, orders: 24 },
  { month: '10 Mai', sales: 2800, orders: 21 },
  { month: '15 Mai', sales: 4100, orders: 35 },
  { month: '20 Mai', sales: 3800, orders: 30 },
  { month: '25 Mai', sales: 5200, orders: 44 },
  { month: '31 Mai', sales: 4800, orders: 40 },
];

const categoryData = [
  { name: 'Médicaments', value: 35 },
  { name: 'Parapharmacie', value: 28 },
  { name: 'Soins & Beauté', value: 20 },
  { name: 'Vitamines', value: 10 },
  { name: 'Bébé & Maman', value: 7 },
];

const fallbackOrders = [
  { id: '#1248', client: 'Ahmed El Amrani', total: 209, status: 'Livré', date: '01/05/2024' },
  { id: '#1247', client: 'Fatima Zahra', total: 189, status: 'En cours', date: '28/04/2024' },
  { id: '#1246', client: 'Youssef Benali', total: 86, status: 'Expédié', date: '20/04/2024' },
  { id: '#1245', client: 'Sara Mounir', total: 320, status: 'Livré', date: '18/04/2024' },
];

const topProducts = [
  { name: 'Bioderma Sensibio', sales: 166, revenue: 14774 },
  { name: 'Doliprane 1000mg', sales: 142, revenue: 6390 },
  { name: 'Avène Eau Thermale', sales: 98, revenue: 7350 },
  { name: 'Nuxe Huile Prodigieuse', sales: 75, revenue: 14925 },
  { name: 'Vitamine C 1000mg', sales: 60, revenue: 7200 },
];


const statusColor = {
  'Livré': 'bg-green-100 text-green-700',
  'En cours': 'bg-blue-100 text-blue-700',
  'Expédié': 'bg-purple-100 text-purple-700',
  'Annulé': 'bg-red-100 text-red-700',
  pending: 'bg-amber-100 text-amber-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const orderStatusLabels = {
  pending: 'En attente',
  processing: 'En cours',
  shipped: 'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

const formatDate = (value) => {
  if (!value) return '-';
  return new Intl.DateTimeFormat('fr-FR').format(new Date(value));
};

const customerName = (order) => order.user?.name || order.shippingAddress?.name || 'Client';

const navItems = [
  { id: 'dashboard', label: 'Tableau de bord', Icon: DashboardIcon },
  { id: 'products', label: 'Produits', Icon: Inventory2Icon },
  { id: 'categories', label: 'Catégories', Icon: CategoryIcon },
  { id: 'subcategories', label: 'Sous-catégories', Icon: AccountTreeIcon },
  { id: 'brands', label: 'Marques', Icon: SellIcon },
  { id: 'orders', label: 'Commandes', Icon: ShoppingCartIcon },
  { id: 'clients', label: 'Clients', Icon: GroupIcon },
  { id: 'analytics', label: 'Analytics', Icon: BarChartIcon },
  { id: 'notifications', label: 'Notifications', Icon: NotificationsIcon },
  { id: 'settings', label: 'Paramètres', Icon: SettingsIcon },
];

function StatCard({ title, value, change, positive, Icon, color }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center`}>
          <Icon sx={{ fontSize: 20 }} />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${positive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {positive ? <TrendingUpIcon sx={{ fontSize: 12 }} /> : <TrendingDownIcon sx={{ fontSize: 12 }} />}
          {change}
        </div>
      </div>
      <p className="text-2xl font-black text-gray-900 mb-1">{value}</p>
      <p className="text-sm text-gray-500">{title}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [clientSearch, setClientSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const response = await api.get('/products'); // automatically sends token
      setProducts(response.data?.products || []);
    } catch (err) {
      console.error('Erreur lors de la récupération des produits:', err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await api.get('/orders?limit=50');
      setOrders(response.data?.orders || []);
    } catch (err) {
      console.error('Erreur lors de la recuperation des commandes:', err);
      setOrders([]);
    }
  };

  const fetchUsers = async (search = '') => {
    try {
      const params = new URLSearchParams({ limit: '50' });
      if (search) params.set('search', search);
      const response = await api.get(`/users?${params.toString()}`);
      setUsers(response.data?.users || []);
    } catch (err) {
      console.error('Erreur lors de la recuperation des clients:', err);
      setUsers([]);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
    fetchOrders();
    fetchUsers();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers(clientSearch);
    }, 250);
    return () => clearTimeout(timer);
  }, [clientSearch]);

  if (loading) return <p>Chargement des produits...</p>;

  const handleLogout = () => { logout(); navigate('/'); };
  const handleViewProduct = (productId) => navigate(`/products/${productId}`);
  const handleEditProduct = (product) => setEditingProduct(product);
  const handleDeleteProduct = async (productId) => {
    const confirmed = window.confirm('Supprimer ce produit ?');
    if (!confirmed) return;

    try {
      await api.delete(`/products/${productId}`);
      fetchProducts();
    } catch (err) {
      console.error('Erreur lors de la suppression du produit:', err);
    }
  };

  const handleOrderStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      toast.success('Statut de commande mis a jour');
      fetchOrders();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de mise a jour');
    }
  };

  const handleUserRole = async (userId, role) => {
    try {
      await api.put(`/users/${userId}/role`, { role });
      toast.success('Role mis a jour');
      fetchUsers(clientSearch);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de mise a jour');
    }
  };

  const handleDisableUser = async (userId) => {
    const confirmed = window.confirm('Desactiver ce client ?');
    if (!confirmed) return;

    try {
      await api.delete(`/users/${userId}`);
      toast.success('Client desactive');
      fetchUsers(clientSearch);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de desactivation');
    }
  };

  const recentOrderRows = orders.length > 0
    ? orders.slice(0, 5).map((order) => ({
      id: `#${order._id?.slice(-6).toUpperCase()}`,
      client: customerName(order),
      total: order.total,
      status: order.status,
      date: formatDate(order.createdAt),
    }))
    : fallbackOrders;

  const lowStockProducts = products
    .filter((product) => Number(product.stock) <= 25)
    .slice(0, 8);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-gray-950 flex flex-col transition-all duration-300 shrink-0 sticky top-0 h-screen`}>
        <div className="p-4 border-b border-gray-800 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSidebarCollapsed(collapsed => !collapsed)}
            aria-label={sidebarCollapsed ? 'Agrandir le menu' : 'Réduire le menu'}
            className="shrink-0 rounded-xl transition-transform hover:scale-105"
          >
            <BrandLogo compact size="sm" />
          </button>
          {!sidebarCollapsed && (
            <span className="font-black text-white text-sm">
              GoldPharma <span className="text-green-400 text-xs font-normal">admin</span>
            </span>
          )}
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setActiveSection(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeSection === id ? 'bg-green-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}>
              <Icon sx={{ fontSize: 16 }} className="shrink-0" />
              {!sidebarCollapsed && label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-800">
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/30 transition-all">
            <LogoutIcon sx={{ fontSize: 16 }} className="shrink-0" />
            {!sidebarCollapsed && 'Déconnexion'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-x-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h1 className="text-xl font-black text-gray-900">
              {navItems.find(n => n.id === activeSection)?.label}
            </h1>
            <p className="text-xs text-gray-500">01/05/2024 – 31/05/2024</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors relative">
              <NotificationsIcon sx={{ fontSize: 16 }} className="text-gray-600" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
            </button>
            <div className="flex items-center gap-2 px-3 py-2 bg-green-50 rounded-xl">
              <div className="w-6 h-6 bg-green-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">A</div>
              <span className="text-sm font-semibold text-gray-900 hidden sm:block">Admin</span>
            </div>
          </div>
        </header>

        <div className="p-6">
          {/* Dashboard */}
          {activeSection === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Total commandes" value="1,248" change="+10.5%" positive Icon={ShoppingCartIcon} color="bg-green-50 text-green-600" />
                <StatCard title="Chiffre d'affaires" value="258,450 MAD" change="+8.5%" positive Icon={TrendingUpIcon} color="bg-blue-50 text-blue-600" />
                <StatCard title="Clients" value="3,682" change="+15.7%" positive Icon={GroupIcon} color="bg-purple-50 text-purple-600" />
                <StatCard title="Produits" value="1,256" change="+4.8%" positive Icon={Inventory2Icon} color="bg-orange-50 text-orange-600" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-card p-5">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="font-bold text-gray-900">Ventes</h3>
                    <span className="flex items-center gap-1.5 text-xs text-gray-500">
                      <span className="w-2.5 h-2.5 bg-green-500 rounded-full" /> Cette période
                    </span>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={salesData}>
                      <defs>
                        <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.15} />
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: '12px' }} />
                      <Area type="monotone" dataKey="sales" stroke="#22c55e" strokeWidth={2.5} fill="url(#salesGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
                  <h3 className="font-bold text-gray-900 mb-5">Top produits</h3>
                  <div className="space-y-4">
                    {topProducts.map((p, i) => (
                      <div key={p.name} className="flex items-center gap-3">
                        <span className="text-xs font-bold text-gray-400 w-4">{i + 1}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">{p.name}</p>
                          <p className="text-xs text-gray-400">{p.sales} ventes</p>
                        </div>
                        <p className="text-xs font-bold text-gray-900 shrink-0">{p.revenue.toLocaleString()} MAD</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">Commandes récentes</h3>
                    <button onClick={() => setActiveSection('orders')} className="text-xs text-green-600 font-semibold hover:text-green-700">Voir tout</button>
                  </div>
                  <div className="space-y-3">
                    {recentOrderRows.map(o => (
                      <div key={o.id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-xs font-bold text-gray-900">{o.id}</p>
                            <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${statusColor[o.status] || 'bg-gray-100 text-gray-700'}`}>
                              {orderStatusLabels[o.status] || o.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-400">{o.client}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs font-bold text-gray-900">{o.total} MAD</p>
                          <p className="text-[10px] text-gray-400">{o.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">Stock faible</h3>
                    <button onClick={() => setActiveSection('products')} className="text-xs text-green-600 font-semibold hover:text-green-700">Voir tout</button>
                  </div>
                  <div className="space-y-3">
                    {(lowStockProducts.length > 0 ? lowStockProducts : products.slice(0, 8)).map(p => (
                      <div key={p._id} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
                        <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-lg border border-gray-100">💊</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">{p.name}</p>
                          <p className="text-xs text-gray-400">{p.category}</p>
                        </div>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.stock === 0 ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                          Stock: {p.stock}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products */}
          {activeSection === 'products' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{products.length} produits</p>
                <AddProduct onCreated={fetchProducts} />
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      {['Produit', 'Catégorie', 'Prix', 'Stock', 'Statut', 'Actions'].map(h => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {products.map(p => (
                      <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image || `https://placehold.co/80x80/f0fdf4/16a34a?text=${encodeURIComponent(p.name?.slice(0, 2) || 'PP')}`}
                              alt={p.name}
                              className="w-9 h-9 bg-gray-100 rounded-xl object-cover"
                            />
                            <span className="font-semibold text-gray-900 text-sm">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-gray-500 text-sm">{p.category}</td>
                        <td className="px-5 py-4 font-semibold text-gray-900">{p.price} MAD</td>
                        <td className="px-5 py-4">
                          <span className={`font-semibold ${p.stock === 0 ? 'text-red-600' : p.stock < 25 ? 'text-orange-600' : 'text-green-600'}`}>{p.stock}</span>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {p.isActive ? 'Actif' : 'Inactif'}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleViewProduct(p._id)}
                              aria-label={`Voir ${p.name}`}
                              title="Voir"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-all hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
                            >
                              <VisibilityIcon sx={{ fontSize: 16 }} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditProduct(p)}
                              aria-label={`Modifier ${p.name}`}
                              title="Modifier"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-all hover:bg-green-50 hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-green-200"
                            >
                              <EditIcon sx={{ fontSize: 16 }} />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProduct(p._id)}
                              aria-label={`Supprimer ${p.name}`}
                              title="Supprimer"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-all hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-200"
                            >
                              <DeleteIcon sx={{ fontSize: 16 }} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {editingProduct && (
                <AddProduct
                  key={editingProduct._id}
                  productToEdit={editingProduct}
                  onCreated={fetchProducts}
                  onClose={() => setEditingProduct(null)}
                />
              )}
            </div>
          )}

          {/* Orders */}
          {activeSection === 'orders' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['#', 'Client', 'Total', 'Statut', 'Date', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.length === 0 ? (
                    <tr><td colSpan="6" className="px-5 py-10 text-center text-gray-500">Aucune commande pour le moment</td></tr>
                  ) : orders.map(order => (
                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-bold text-gray-900">#{order._id?.slice(-6).toUpperCase()}</td>
                      <td className="px-5 py-4 text-gray-700">
                        <p className="font-semibold">{customerName(order)}</p>
                        <p className="text-xs text-gray-400">{order.shippingAddress?.city || order.user?.email}</p>
                      </td>
                      <td className="px-5 py-4 font-semibold text-gray-900">{order.total} MAD</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[order.status] || 'bg-gray-100 text-gray-700'}`}>
                          {orderStatusLabels[order.status] || order.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-500">{formatDate(order.createdAt)}</td>
                      <td className="px-5 py-4">
                        <select
                          value={order.status}
                          onChange={(event) => handleOrderStatus(order._id, event.target.value)}
                          className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs font-semibold text-gray-700 focus:border-green-400 focus:outline-none"
                        >
                          {Object.entries(orderStatusLabels).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === 'categories' && <TaxonomyManager type="categories" />}
          {activeSection === 'subcategories' && <TaxonomyManager type="subcategories" />}
          {activeSection === 'brands' && <TaxonomyManager type="brands" />}

          {activeSection === 'clients' && (
            <div className="space-y-5">
              <div className="relative max-w-md">
                <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={clientSearch}
                  onChange={(event) => setClientSearch(event.target.value)}
                  placeholder="Rechercher un client..."
                  className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                />
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      {['Client', 'Telephone', 'Role', 'Statut', 'Inscription', 'Actions'].map(h => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {users.length === 0 ? (
                      <tr><td colSpan="6" className="px-5 py-10 text-center text-gray-500">Aucun client trouve</td></tr>
                    ) : users.map(user => (
                      <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-900">{user.name}</p>
                          <p className="text-xs text-gray-400">{user.email}</p>
                        </td>
                        <td className="px-5 py-4 text-gray-500">{user.phone || '-'}</td>
                        <td className="px-5 py-4">
                          <select
                            value={user.role}
                            onChange={(event) => handleUserRole(user._id, event.target.value)}
                            className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs font-semibold text-gray-700 focus:border-green-400 focus:outline-none"
                          >
                            <option value="user">Client</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${user.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {user.isActive ? 'Actif' : 'Inactif'}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-gray-500">{formatDate(user.createdAt)}</td>
                        <td className="px-5 py-4">
                          <button type="button" onClick={() => handleDisableUser(user._id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
                            <DeleteIcon sx={{ fontSize: 16 }} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {[
                { title: 'Commandes en attente', value: orders.filter(order => order.status === 'pending').length, tone: 'bg-amber-50 text-amber-700' },
                { title: 'Stock faible', value: lowStockProducts.length, tone: 'bg-orange-50 text-orange-700' },
                { title: 'Clients inactifs', value: users.filter(user => !user.isActive).length, tone: 'bg-red-50 text-red-700' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-card">
                  <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${item.tone}`}>
                    <NotificationsIcon sx={{ fontSize: 18 }} />
                  </div>
                  <p className="text-2xl font-black text-gray-900">{item.value}</p>
                  <p className="text-sm text-gray-500">{item.title}</p>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'settings' && (
            <div className="max-w-2xl rounded-2xl border border-gray-100 bg-white p-5 shadow-card">
              <h3 className="font-bold text-gray-900 mb-5">Parametres de boutique</h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Nom de la boutique</label>
                  <input defaultValue="GoldPharma" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Email de contact</label>
                  <input defaultValue="contact@goldpharma.ma" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Livraison gratuite a partir de</label>
                  <input type="number" defaultValue="200" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20" />
                </div>
                <button type="button" onClick={() => toast.success('Parametres enregistres')} className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700">
                  <SaveIcon sx={{ fontSize: 16 }} />
                  Enregistrer
                </button>
              </div>
            </div>
          )}

          {/* Analytics */}
          {activeSection === 'analytics' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
                  <h3 className="font-bold text-gray-900 mb-5">Commandes par jour</h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                      <Bar dataKey="orders" fill="#22c55e" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
                  <h3 className="font-bold text-gray-900 mb-5">Ventes par catégorie</h3>
                  <div className="space-y-3">
                    {categoryData.map(c => (
                      <div key={c.name} className="flex items-center gap-3">
                        <span className="text-sm text-gray-600 w-32 shrink-0">{c.name}</span>
                        <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full" style={{ width: `${c.value}%` }} />
                        </div>
                        <span className="text-sm font-bold text-gray-900 w-8 text-right">{c.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {!['dashboard', 'products', 'categories', 'subcategories', 'brands', 'orders', 'analytics', 'clients', 'notifications', 'settings'].includes(activeSection) && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-6xl mb-4">🚧</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Section en développement</h3>
              <p className="text-gray-500">Cette section sera bientôt disponible.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
