import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../lib/api';
import toast from 'react-hot-toast';
import DashboardIcon from '@mui/icons-material/Dashboard';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import GroupIcon from '@mui/icons-material/Group';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LogoutIcon from '@mui/icons-material/Logout';
import HomeIcon from '@mui/icons-material/Home';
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
import BusinessIcon from '@mui/icons-material/Business';
import CampaignIcon from '@mui/icons-material/Campaign';
import StarIcon from '@mui/icons-material/Star';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import ViewCarouselIcon from '@mui/icons-material/ViewCarousel';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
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
  ready_to_ship: 'bg-cyan-100 text-cyan-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

const orderStatusLabels = {
  pending: 'En attente',
  processing: 'En cours',
  ready_to_ship: "Prêt à l'expédition",
  shipped: 'Expédiée',
  delivered: 'Livrée',
  cancelled: 'Annulée',
};

const formatDate = (value) => {
  if (!value) return '-';
  return new Intl.DateTimeFormat('fr-FR').format(new Date(value));
};

const customerName = (order) => order.user?.name || order.shippingAddress?.name || 'Client';

const money = (value) => `${Number(value || 0).toFixed(2)} MAD`;

const escapeHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const navItems = [
  { id: 'dashboard', label: 'Tableau de bord', Icon: DashboardIcon },
  { id: 'products', label: 'Produits', Icon: Inventory2Icon },
  { id: 'categories', label: 'Catégories', Icon: CategoryIcon },
  { id: 'popular-categories', label: 'Catégories Populaires', Icon: StarIcon },
  { id: 'subcategories', label: 'Sous-catégories', Icon: AccountTreeIcon },
  { id: 'brands', label: 'Marques', Icon: SellIcon },
  { id: 'orders', label: 'Commandes', Icon: ShoppingCartIcon },
  { id: 'delivery', label: 'Livraison', Icon: LocalShippingIcon },
  { id: 'clients', label: 'Clients', Icon: GroupIcon },
  { id: 'b2b-requests', label: 'Demandes B2B', Icon: BusinessIcon },
  { id: 'promotions', label: 'Promotions', Icon: CampaignIcon },
  { id: 'carousel-settings', label: 'Carrousel Accueil', Icon: ViewCarouselIcon },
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
  const { settings, refreshSettings } = useSettings();
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [trackingNumbers, setTrackingNumbers] = useState({});
  const [users, setUsers] = useState([]);
  const [b2bRequests, setB2bRequests] = useState([]);
  const [promoBanners, setPromoBanners] = useState([]);
  const [newBanner, setNewBanner] = useState({
    imageUrl: '',
    link: '',
    order: 0,
  });
  const [bannerFile, setBannerFile] = useState(null);
  const [bannerPreview, setBannerPreview] = useState('');
  const [savingBanner, setSavingBanner] = useState(false);
  const [clientSearch, setClientSearch] = useState('');
  const [productSearch, setProductSearch] = useState('');
  const [productsPage, setProductsPage] = useState(1);
  const [carouselSearch, setCarouselSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);
  const [popularCategories, setPopularCategories] = useState([]);
  const [categoryImageFiles, setCategoryImageFiles] = useState({});
  const [categoryImageUrls, setCategoryImageUrls] = useState({});
  const [categoryUpdateMessage, setCategoryUpdateMessage] = useState('');
  const [updatingCategoryId, setUpdatingCategoryId] = useState(null);
  const [loading, setLoading] = useState(true);

  // States for Double Banner section (arrays of slides)
  const [doubleBanner, setDoubleBanner] = useState({
    leftBanners: [],
    rightBanners: [],
  });

  // State for adding a Left slide
  const [leftNewSlide, setLeftNewSlide] = useState({ imageUrl: '', link: '' });
  const [leftNewFile, setLeftNewFile] = useState(null);
  const [leftNewPreview, setLeftNewPreview] = useState('');
  const [savingLeftSlide, setSavingLeftSlide] = useState(false);

  // State for adding a Right slide
  const [rightNewSlide, setRightNewSlide] = useState({ imageUrl: '', link: '' });
  const [rightNewFile, setRightNewFile] = useState(null);
  const [rightNewPreview, setRightNewPreview] = useState('');
  const [savingRightSlide, setSavingRightSlide] = useState(false);

  const [formSettings, setFormSettings] = useState({
    name: '',
    email: '',
    freeShippingFrom: 200,
    phone: '',
    address: '',
    healthMinistryCert: '',
  });

  useEffect(() => {
    if (settings) {
      setFormSettings({
        name: settings.name || '',
        email: settings.email || '',
        freeShippingFrom: settings.freeShippingFrom ?? 200,
        phone: settings.phone || '',
        address: settings.address || '',
        healthMinistryCert: settings.healthMinistryCert || '',
      });
    }
  }, [settings]);

  const handleSaveSettings = async () => {
    try {
      await api.put('/settings', formSettings);
      toast.success('Paramètres enregistrés avec succès');
      refreshSettings();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur lors de la sauvegarde des paramètres');
    }
  };
  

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
      const response = await api.get('/orders?limit=1000');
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

  const fetchB2bRequests = async () => {
    try {
      const response = await api.get('/b2b-requests');
      setB2bRequests(response.data?.requests || []);
    } catch (err) {
      console.error('Erreur lors de la recuperation des demandes B2B:', err);
      setB2bRequests([]);
    }
  };

  const fetchPromoBanners = async () => {
    try {
      const response = await api.get('/promo-banners');
      setPromoBanners(response.data?.banners || []);
    } catch (err) {
      console.error('Erreur lors de la recuperation des banners:', err);
      setPromoBanners([]);
    }
  };

  const fetchDoubleBanner = async () => {
    try {
      const response = await api.get('/promotions/double-banners');
      if (response.data?.doubleBanner) {
        const db = response.data.doubleBanner;
        setDoubleBanner({
          leftBanners: db.leftBanners || [],
          rightBanners: db.rightBanners || [],
        });
      }
    } catch (err) {
      console.error('Erreur lors de la recuperation des double banners:', err);
    }
  };

  const fetchPopularCategories = async () => {
    try {
      const response = await api.get('/promotions/popular-categories');
      setPopularCategories(response.data?.categories || []);
    } catch (err) {
      console.error('Erreur lors de la récupération des catégories populaires:', err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchProducts();
    fetchOrders();
    fetchUsers();
    fetchB2bRequests();
    fetchPromoBanners();
    fetchDoubleBanner();
    fetchPopularCategories();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers(clientSearch);
    }, 250);
    return () => clearTimeout(timer);
  }, [clientSearch]);

  useEffect(() => {
    setTrackingNumbers((current) => {
      const next = { ...current };
      orders.forEach((order) => {
        if (next[order._id] === undefined) {
          next[order._id] = order.trackingNumber || '';
        }
      });
      return next;
    });
  }, [orders]);

  const filteredProducts = useMemo(() => {
    const query = productSearch.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) =>
      String(product.name || '').toLowerCase().includes(query)
    );
  }, [products, productSearch]);

  useEffect(() => {
    setProductsPage(1);
  }, [productSearch]);

  const paginatedProducts = useMemo(() => {
    const start = (productsPage - 1) * 15;
    const end = start + 15;
    return filteredProducts.slice(start, end);
  }, [filteredProducts, productsPage]);

  const productsTotalPages = useMemo(() => {
    return Math.ceil(filteredProducts.length / 15) || 1;
  }, [filteredProducts]);

  const filteredCarouselProducts = useMemo(() => {
    const query = carouselSearch.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) =>
      String(product.name || '').toLowerCase().includes(query)
    );
  }, [products, carouselSearch]);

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

  const handleTrackingChange = (orderId, value) => {
    setTrackingNumbers((current) => ({ ...current, [orderId]: value }));
  };

  const csvValue = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;

  const handleExportDeliveryOrders = () => {
    if (deliveryOrders.length === 0) {
      toast.error('Aucune commande a exporter');
      return;
    }

    const headers = ['Nom', 'Téléphone', 'Adresse', 'Ville', 'Total_A_Collecter'];
    const rows = deliveryOrders.map((order) => [
      customerName(order),
      order.shippingAddress?.phone || '',
      order.shippingAddress?.address || '',
      order.shippingAddress?.city || '',
      order.total || 0,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map(csvValue).join(';'))
      .join('\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `livraison-commandes-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    toast.success('Fichier livraison exporte');
  };

  const handleMarkAsShipped = async (orderId) => {
    try {
      await api.put(`/orders/${orderId}/status`, {
        status: 'shipped',
        trackingNumber: trackingNumbers[orderId] || '',
      });
      toast.success('Commande marquee comme expediee');
      fetchOrders();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de mise a jour');
    }
  };

  const isB2BOrder = (order) => {
    const user = order.user || {};
    const business = user.business || {};
    const role = String(user.role || '').toLowerCase();
    const iceNumber = business.iceNumber || business.ice || user.iceNumber || user.ice;

    return Boolean(
      String(iceNumber || '').trim() ||
      role === 'wholesaler' ||
      role === 'b2b' ||
      role === 'grossiste' ||
      business.isProfessional
    );
  };

  const invoiceAction = (order) => {
    const isB2B = isB2BOrder(order);

    return {
      isB2B,
      label: isB2B ? 'Facture B2B' : 'Ticket de Caisse',
      className: isB2B
        ? 'bg-green-600 text-white hover:bg-green-700'
        : 'bg-blue-600 text-white hover:bg-blue-700',
    };
  };

  const invoiceRows = (order) => (
    (order.items || []).map((item) => {
      const quantity = Number(item.quantity || 0);
      const price = Number(item.price || 0);
      return `
        <tr>
          <td>${escapeHtml(item.name || 'Produit')}</td>
          <td class="num">${quantity}</td>
          <td class="num">${money(price)}</td>
          <td class="num">${money(price * quantity)}</td>
        </tr>
      `;
    }).join('')
  );

  const buildInvoiceHtml = (order, type) => {
    const isB2B = type === 'b2b';
    const totalTtc = Number(order.total || 0);
    const totalHt = isB2B ? totalTtc / 1.2 : totalTtc;
    const tva = isB2B ? totalTtc - totalHt : 0;
    const invoiceTitle = isB2B ? 'Facture B2B' : 'Ticket de Caisse';
    const client = escapeHtml(customerName(order));
    const business = order.user?.business || {};
    const ice = escapeHtml(business.iceNumber || business.ice || order.user?.iceNumber || order.user?.ice || '-');

    order = {
      ...order,
      shippingAddress: isB2B
        ? {
          ...order.shippingAddress,
          phone: escapeHtml(order.shippingAddress?.phone || ''),
          address: escapeHtml(order.shippingAddress?.address || ''),
          city: escapeHtml(order.shippingAddress?.city || ''),
        }
        : {},
    };

    return `
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>${invoiceTitle} - ${order._id}</title>
          <style>
            * { box-sizing: border-box; }
            body { font-family: Arial, sans-serif; color: #111827; margin: 0; padding: 32px; background: #f9fafb; }
            .invoice { max-width: 840px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 28px; }
            .top { display: flex; justify-content: space-between; gap: 24px; border-bottom: 2px solid #16a34a; padding-bottom: 18px; margin-bottom: 24px; }
            h1 { margin: 0; font-size: 28px; color: ${isB2B ? '#15803d' : '#2563eb'}; }
            .muted { color: #6b7280; font-size: 13px; line-height: 1.5; }
            .box { border: 1px solid #e5e7eb; border-radius: 10px; padding: 14px; margin-bottom: 18px; }
            table { width: 100%; border-collapse: collapse; margin-top: 14px; }
            th { background: #f3f4f6; color: #374151; font-size: 12px; text-transform: uppercase; text-align: left; }
            th, td { border-bottom: 1px solid #e5e7eb; padding: 12px; font-size: 14px; }
            .num { text-align: right; white-space: nowrap; }
            .totals { margin-left: auto; width: 320px; margin-top: 18px; }
            .line { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
            .grand { font-size: 18px; font-weight: 800; color: #111827; border-bottom: 0; }
            @media print { body { background: #fff; padding: 0; } .invoice { border: 0; border-radius: 0; } }
          </style>
        </head>
        <body>
          <main class="invoice">
            <section class="top">
              <div>
                <h1>${invoiceTitle}</h1>
                <p class="muted">Commande #${order._id?.slice(-6).toUpperCase()}<br />Date: ${formatDate(order.createdAt)}</p>
              </div>
              <div class="muted" style="text-align:right">
                GoldPara<br />
                Document généré depuis l'administration
              </div>
            </section>

            <section class="box">
              <strong>Client:</strong> ${client}<br />
              ${isB2B ? `<strong>Client ICE:</strong> ${ice}<br />` : ''}
              ${order.shippingAddress?.phone ? `<strong>Téléphone:</strong> ${order.shippingAddress.phone}<br />` : ''}
              ${order.shippingAddress?.address ? `<strong>Adresse:</strong> ${order.shippingAddress.address}, ${order.shippingAddress?.city || ''}` : ''}
            </section>

            <table>
              <thead>
                <tr>
                  <th>Produit</th>
                  <th class="num">Qté</th>
                  <th class="num">Prix</th>
                  <th class="num">Total</th>
                </tr>
              </thead>
              <tbody>${invoiceRows(order)}</tbody>
            </table>

            <section class="totals">
              ${isB2B ? `
                <div class="line"><span>Total HT</span><strong>${money(totalHt)}</strong></div>
                <div class="line"><span>TVA (20%)</span><strong>${money(tva)}</strong></div>
                <div class="line grand"><span>Total TTC</span><strong>${money(totalTtc)}</strong></div>
              ` : `
                <div class="line grand"><span>Total final</span><strong>${money(totalTtc)}</strong></div>
              `}
            </section>
          </main>
        </body>
      </html>
    `;
  };

  const handleGenerateInvoice = (order) => {
    const type = isB2BOrder(order) ? 'b2b' : 'retail';
    const invoiceWindow = window.open('', '_blank', 'width=900,height=1100');
    if (!invoiceWindow) {
      toast.error('Autorisez les pop-ups pour générer la facture');
      return;
    }

    invoiceWindow.document.open();
    invoiceWindow.document.write(buildInvoiceHtml(order, type));
    invoiceWindow.document.close();
    invoiceWindow.focus();
    invoiceWindow.print();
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

  const deleteClient = async (clientId) => {
    const confirmed = window.confirm('Supprimer ce client définitivement ?');
    if (!confirmed) return;

    try {
      await api.delete(`/users/${clientId}`);
      toast.success('Client supprimé avec succès');
      setUsers(prevUsers => prevUsers.filter(u => u._id !== clientId));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  const handleB2bRequestStatus = async (requestId, status) => {
    try {
      await api.put(`/b2b-requests/${requestId}/status`, { status });
      toast.success(`Demande ${status === 'approuve' ? 'approuvée' : 'refusée'}`);
      fetchB2bRequests();
      fetchUsers(clientSearch);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur lors du traitement de la demande');
    }
  };

  const handleDeleteB2bRequest = async (requestId) => {
    const confirmed = window.confirm('Supprimer cette demande B2B ?');
    if (!confirmed) return;

    try {
      await api.delete(`/b2b-requests/${requestId}`);
      toast.success('Demande B2B supprimee');
      setB2bRequests((current) => current.filter((request) => request._id !== requestId));
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur lors de la suppression de la demande');
    }
  };

  const applyFeaturedProduct = (productId, updatedProduct, fallbackIsFeatured) => {
    setProducts(currentProducts =>
      currentProducts.map(product =>
        product._id === productId
          ? { ...product, ...(updatedProduct || {}), isFeatured: updatedProduct?.isFeatured ?? fallbackIsFeatured }
          : product
      )
    );
  };

  const handleToggleFeatured = async (productId, currentIsFeatured) => {
    try {
      const nextIsFeatured = !currentIsFeatured;
      const { data } = await api.put(`/products/${productId}/featured`, { isFeatured: nextIsFeatured });
      toast.success('Statut vedette mis à jour');
      applyFeaturedProduct(productId, data?.product, nextIsFeatured);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de mise à jour');
    }
  };

  const handleCarouselSelection = async (productId, isFeatured) => {
    try {
      const { data } = await api.put(`/products/${productId}/featured`, { isFeatured });
      toast.success(isFeatured ? 'Produit ajoute au carrousel' : 'Produit retire du carrousel');
      applyFeaturedProduct(productId, data?.product, isFeatured);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur de mise a jour du carrousel');
    }
  };

  const handleCreateBanner = async (e) => {
    e.preventDefault();
    setSavingBanner(true);

    try {
      const formData = new FormData();
      formData.append('link', newBanner.link);
      formData.append('order', newBanner.order);

      if (bannerFile) {
         formData.append('image', bannerFile);
      } else if (newBanner.imageUrl) {
         formData.append('imageUrl', newBanner.imageUrl);
      } else {
         toast.error('Veuillez fournir un fichier image ou une URL');
         setSavingBanner(false);
         return;
      }

      await api.post('/promo-banners', formData);
      toast.success('Banner ajouté avec succès');
      setNewBanner({ imageUrl: '', link: '', order: 0 });
      setBannerFile(null);
      setBannerPreview('');
      fetchPromoBanners();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Erreur lors de l'ajout du banner");
    } finally {
      setSavingBanner(false);
    }
  };

  const handleUpdateCategory = async (categoryId) => {
    const selectedFile = categoryImageFiles[categoryId];
    const imageUrl = categoryImageUrls[categoryId]?.trim();

    if (!selectedFile && !imageUrl) {
      toast.error('Veuillez choisir une image ou saisir une URL');
      return;
    }

    setUpdatingCategoryId(categoryId);
    setCategoryUpdateMessage('');

    try {
      const payload = selectedFile ? new FormData() : { imageUrl };

      if (selectedFile) {
        payload.append('image', selectedFile);
      }

      const response = await api.put(`/promotions/popular-categories/${categoryId}/image`, payload);
      const updatedCategory = response.data?.category;

      setPopularCategories(prev =>
        prev.map(cat => cat._id === categoryId ? updatedCategory : cat)
      );
      setCategoryImageFiles(prev => {
        const next = { ...prev };
        delete next[categoryId];
        return next;
      });
      setCategoryImageUrls(prev => ({ ...prev, [categoryId]: '' }));
      setCategoryUpdateMessage('Image mise a jour avec succes. Elle est maintenant visible sur la page d accueil.');
      toast.success('Image mise a jour avec succes');
    } catch (err) {
      console.error('Erreur lors de la mise a jour de la categorie:', err);
      toast.error(err?.response?.data?.message || 'Erreur lors de la mise a jour');
    } finally {
      setUpdatingCategoryId(null);
    }
  };

  const handleDeleteBanner = async (bannerId) => {
    const confirmed = window.confirm('Supprimer ce banner promotionnel ?');
    if (!confirmed) return;

    try {
      await api.delete(`/promo-banners/${bannerId}`);
      toast.success('Banner supprimé');
      fetchPromoBanners();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur lors de la suppression');
    }
  };

  const handleAddSlide = async (side) => {
    const isLeft = side === 'left';
    const newSlide = isLeft ? leftNewSlide : rightNewSlide;
    const newFile = isLeft ? leftNewFile : rightNewFile;
    const setSaving = isLeft ? setSavingLeftSlide : setSavingRightSlide;
    const setNewSlide = isLeft ? setLeftNewSlide : setRightNewSlide;
    const setNewFile = isLeft ? setLeftNewFile : setRightNewFile;
    const setNewPreview = isLeft ? setLeftNewPreview : setRightNewPreview;

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('side', side);
      formData.append('link', newSlide.link);

      if (newFile) {
        formData.append('image', newFile);
      } else if (newSlide.imageUrl) {
        formData.append('imageUrl', newSlide.imageUrl);
      } else {
        toast.error('Veuillez fournir un fichier image ou une URL');
        setSaving(false);
        return;
      }

      const response = await api.post('/promotions/double-banners/add', formData);
      toast.success(`Slide ajouté à ${isLeft ? 'gauche' : 'droite'} avec succès`);

      if (response.data?.doubleBanner) {
        const db = response.data.doubleBanner;
        setDoubleBanner({
          leftBanners: db.leftBanners || [],
          rightBanners: db.rightBanners || [],
        });
      }

      // Reset form
      setNewSlide({ imageUrl: '', link: '' });
      setNewFile(null);
      setNewPreview('');
    } catch (err) {
      toast.error(err?.response?.data?.message || "Erreur lors de l'ajout du slide");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSlide = async (side, slideId) => {
    const confirmed = window.confirm(`Supprimer ce slide de ${side === 'left' ? 'gauche' : 'droite'} ?`);
    if (!confirmed) return;

    try {
      const response = await api.delete(`/promotions/double-banners/${side}/${slideId}`);
      toast.success('Slide supprimé avec succès');

      if (response.data?.doubleBanner) {
        const db = response.data.doubleBanner;
        setDoubleBanner({
          leftBanners: db.leftBanners || [],
          rightBanners: db.rightBanners || [],
        });
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Erreur lors de la suppression du slide');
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

  const deliveryOrders = orders.filter((order) => ['pending', 'ready_to_ship'].includes(order.status));

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-gray-950 flex flex-col transition-all duration-300 shrink-0 min-h-screen`}>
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
              GoldPara <span className="text-green-400 text-xs font-normal">admin</span>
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
        <div className="p-3 border-t border-gray-800 space-y-1">
          <button onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:bg-gray-800 hover:text-white transition-all cursor-pointer">
            <HomeIcon sx={{ fontSize: 16 }} className="shrink-0" />
            {!sidebarCollapsed && 'Retour à l\'accueil'}
          </button>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-900/30 transition-all cursor-pointer">
            <LogoutIcon sx={{ fontSize: 16 }} className="shrink-0" />
            {!sidebarCollapsed && 'Déconnexion'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0 overflow-x-hidden min-h-screen flex flex-col">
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
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-gray-500">
                  {filteredProducts.length} / {products.length} produits
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="relative w-full sm:w-72">
                    <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="search"
                      value={productSearch}
                      onChange={(event) => setProductSearch(event.target.value)}
                      placeholder="Rechercher un produit..."
                      className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-700 transition-all placeholder:text-gray-400 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                    />
                  </div>
                  <AddProduct onCreated={fetchProducts} />
                </div>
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
                    {paginatedProducts.map(p => (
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
                        <td className="px-5 py-4 font-semibold text-gray-900">
                          <div>{p.price} MAD</div>
                          {p.wholesalePrice ? <div className="text-xs font-medium text-green-600">Grossiste: {p.wholesalePrice} MAD</div> : null}
                        </td>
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
                    {filteredProducts.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-5 py-8 text-center text-sm text-gray-500">
                          Aucun produit trouve.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                {/* Pagination Controls */}
                {productsTotalPages > 1 && (
                  <div className="flex items-center justify-center gap-1.5 border-t border-gray-100 px-5 py-4 bg-white select-none">
                    <button
                      type="button"
                      disabled={productsPage === 1}
                      onClick={() => setProductsPage((current) => Math.max(1, current - 1))}
                      className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    >
                      Previous
                    </button>
                    
                    {(() => {
                      const total = productsTotalPages;
                      const current = productsPage;
                      let pages = [];
                      if (total <= 7) {
                        pages = Array.from({ length: total }, (_, i) => i + 1);
                      } else if (current <= 4) {
                        pages = [1, 2, 3, 4, 5, '...', total];
                      } else if (current >= total - 3) {
                        pages = [1, '...', total - 4, total - 3, total - 2, total - 1, total];
                      } else {
                        pages = [1, '...', current - 1, current, current + 1, '...', total];
                      }
                      return pages.map((pNum, index) => {
                        if (pNum === '...') {
                          return (
                            <span key={`dots-${index}`} className="px-2 text-gray-400 font-bold select-none">
                              ...
                            </span>
                          );
                        }
                        return (
                          <button
                            key={pNum}
                            type="button"
                            onClick={() => setProductsPage(pNum)}
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold transition-all cursor-pointer ${
                              productsPage === pNum
                                ? 'bg-green-600 text-white'
                                : 'border border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            {pNum}
                          </button>
                        );
                      });
                    })()}

                    <button
                      type="button"
                      disabled={productsPage === productsTotalPages}
                      onClick={() => setProductsPage((current) => Math.min(productsTotalPages, current + 1))}
                      className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                )}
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
                  ) : orders.map(order => {
                    const action = invoiceAction(order);

                    return (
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
                          <div className="flex flex-wrap items-center gap-2">
                            <select
                              value={order.status}
                              onChange={(event) => handleOrderStatus(order._id, event.target.value)}
                              className="rounded-lg border border-gray-200 bg-white px-2 py-1.5 text-xs font-semibold text-gray-700 focus:border-green-400 focus:outline-none"
                            >
                              {Object.entries(orderStatusLabels).map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={() => handleGenerateInvoice(order)}
                              className={`inline-flex items-center justify-center rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${action.className}`}
                              title={action.isB2B ? 'Generer la facture professionnelle' : 'Generer le ticket retail'}
                            >
                              {action.label}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Delivery */}
          {activeSection === 'delivery' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-900">{deliveryOrders.length} commande(s) a preparer</p>
                  <p className="text-xs text-gray-500">Commandes en attente ou prêtes à l'expédition</p>
                </div>
                <button
                  type="button"
                  onClick={handleExportDeliveryOrders}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-blue-600 px-4 py-3 text-sm font-bold text-white shadow-card transition-all hover:from-green-700 hover:to-blue-700"
                >
                  <FileDownloadIcon sx={{ fontSize: 18 }} />
                  Exporter pour la société de livraison (Excel/CSV)
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[980px] text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {['Order ID', 'Client Name', 'City', 'Phone', 'Total Amount', 'Tracking Number', 'Action'].map(h => (
                          <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {deliveryOrders.length === 0 ? (
                        <tr><td colSpan="7" className="px-5 py-10 text-center text-gray-500">Aucune commande prête pour la livraison</td></tr>
                      ) : deliveryOrders.map(order => (
                        <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-4 font-bold text-gray-900">#{order._id?.slice(-6).toUpperCase()}</td>
                          <td className="px-5 py-4 text-gray-700">
                            <p className="font-semibold">{customerName(order)}</p>
                            <p className="text-xs text-gray-400">{orderStatusLabels[order.status] || order.status}</p>
                          </td>
                          <td className="px-5 py-4 text-gray-600">{order.shippingAddress?.city || '-'}</td>
                          <td className="px-5 py-4 font-semibold text-gray-900">{order.shippingAddress?.phone || '-'}</td>
                          <td className="px-5 py-4 font-semibold text-gray-900">{order.total} MAD</td>
                          <td className="px-5 py-4">
                            <input
                              type="text"
                              value={trackingNumbers[order._id] || ''}
                              onChange={(event) => handleTrackingChange(order._id, event.target.value)}
                              placeholder="Numero de suivi"
                              className="w-full min-w-40 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                            />
                          </td>
                          <td className="px-5 py-4">
                            <button
                              type="button"
                              onClick={() => handleMarkAsShipped(order._id)}
                              className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-green-700"
                            >
                              <LocalShippingIcon sx={{ fontSize: 16 }} />
                              Marquer comme Expédié
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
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
                          <button type="button" onClick={() => deleteClient(user._id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600">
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

          {activeSection === 'b2b-requests' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-x-auto overflow-y-auto max-h-[calc(100vh-220px)] w-full">
              <table className="w-full min-w-[1000px] text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Parapharmacie', 'ICE', 'Ville', 'Téléphone', 'Email', 'Statut', 'Actions'].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {b2bRequests.length === 0 ? (
                    <tr><td colSpan="7" className="px-5 py-10 text-center text-gray-500">Aucune demande B2B pour le moment</td></tr>
                  ) : b2bRequests.map(request => (
                    <tr key={request._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-semibold text-gray-900">{request.nomParapharmacie}</td>
                      <td className="px-5 py-4 text-gray-700">{request.ice}</td>
                      <td className="px-5 py-4 text-gray-500">{request.ville}</td>
                      <td className="px-5 py-4 text-gray-500">{request.telephone}</td>
                      <td className="px-5 py-4 text-gray-500">{request.email}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          request.status === 'approuve'
                            ? 'bg-green-100 text-green-700'
                            : request.status === 'refuse'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-amber-100 text-amber-700'
                        }`}>
                          {request.status === 'approuve' ? 'Approuvée' : request.status === 'refuse' ? 'Refusée' : 'En attente'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          {request.status === 'en_attente' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleB2bRequestStatus(request._id, 'approuve')}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-green-50 px-2.5 py-1.5 text-xs font-semibold text-green-700 hover:bg-green-100 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-sm"
                                title="Accepter la demande B2B"
                              >
                                <CheckIcon sx={{ fontSize: 14 }} />
                                <span>Accepter</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleB2bRequestStatus(request._id, 'refuse')}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-100 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 shadow-sm"
                                title="Refuser la demande B2B"
                              >
                                <CloseIcon sx={{ fontSize: 14 }} />
                                <span>Refuser</span>
                              </button>
                            </>
                          ) : (
                            <span className="text-xs text-gray-400 font-medium mr-2">Traitée</span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteB2bRequest(request._id)}
                            className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 hover:scale-[1.05] active:scale-[0.95] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-200"
                            title="Supprimer la demande B2B"
                          >
                            <DeleteIcon sx={{ fontSize: 18 }} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeSection === 'carousel-settings' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-black text-gray-900">Sélection du Carrousel</h3>
                  <p className="text-xs text-gray-500">Sélectionnez les produits qui apparaîtront dans la section "Sélection parapharmacie" sur l'accueil.</p>
                </div>
                <div className="relative w-full sm:w-72">
                  <SearchIcon sx={{ fontSize: 16 }} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="search"
                    value={carouselSearch}
                    onChange={(event) => setCarouselSearch(event.target.value)}
                    placeholder="Rechercher un produit..."
                    className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm text-gray-700 transition-all placeholder:text-gray-400 focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-x-auto overflow-y-auto max-h-[calc(100vh-220px)] w-full">
                <table className="w-full min-w-[800px] text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      {['Produit', 'Catégorie', 'Prix', 'Statut Vedette', 'Actions'].map(h => (
                        <th key={h} className="text-left px-5 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredCarouselProducts.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-5 py-8 text-center text-sm text-gray-500">
                          Aucun produit trouvé.
                        </td>
                      </tr>
                    ) : filteredCarouselProducts.map(p => (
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
                          <button
                            type="button"
                            onClick={() => handleToggleFeatured(p._id, p.isFeatured)}
                            aria-label={`Toggle featured for ${p.name}`}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                              p.isFeatured ? 'bg-green-600' : 'bg-gray-200'
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                                p.isFeatured ? 'translate-x-6' : 'translate-x-1'
                              }`}
                            />
                          </button>
                        </td>
                        <td className="px-5 py-4">
                          {p.isFeatured ? (
                            <button
                              type="button"
                              onClick={() => handleCarouselSelection(p._id, false)}
                              className="inline-flex items-center justify-center rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition-all hover:bg-red-100 hover:text-red-700 focus:outline-none focus:ring-2 focus:ring-red-200"
                              title="Retirer du carrousel"
                            >
                              Supprimer
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleCarouselSelection(p._id, true)}
                              className="inline-flex items-center justify-center rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 transition-all hover:bg-green-100 hover:text-green-800 focus:outline-none focus:ring-2 focus:ring-green-200"
                              title="Ajouter au carrousel"
                            >
                              Ajouter
                            </button>
                          )}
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
              <h3 className="font-bold text-gray-900 mb-5">Paramètres de la boutique</h3>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Nom de la boutique</label>
                  <input
                    type="text"
                    value={formSettings.name}
                    onChange={(e) => setFormSettings({ ...formSettings, name: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Email de contact</label>
                  <input
                    type="email"
                    value={formSettings.email}
                    onChange={(e) => setFormSettings({ ...formSettings, email: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Téléphone</label>
                  <input
                    type="text"
                    value={formSettings.phone}
                    onChange={(e) => setFormSettings({ ...formSettings, phone: e.target.value })}
                    placeholder="Ex: +212 522 000 000"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Adresse</label>
                  <input
                    type="text"
                    value={formSettings.address}
                    onChange={(e) => setFormSettings({ ...formSettings, address: e.target.value })}
                    placeholder="Ex: 123 Avenue Hassan II, Casablanca, Maroc"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Certificat Ministère de la Santé</label>
                  <input
                    type="text"
                    value={formSettings.healthMinistryCert}
                    onChange={(e) => setFormSettings({ ...formSettings, healthMinistryCert: e.target.value })}
                    placeholder="Ex: DEC-2026-99218"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-gray-700">Livraison gratuite à partir de (MAD)</label>
                  <input
                    type="number"
                    value={formSettings.freeShippingFrom}
                    onChange={(e) => setFormSettings({ ...formSettings, freeShippingFrom: Number(e.target.value) || 0 })}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/20"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSaveSettings}
                  className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 transition-colors"
                >
                  <SaveIcon sx={{ fontSize: 16 }} />
                  Enregistrer
                </button>
              </div>
            </div>
          )}

          {activeSection === 'promotions' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6">
                
                {/* List banners */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
                  <h3 className="font-bold text-gray-900 mb-5">Banners actuels</h3>
                  <div className="space-y-4">
                    {promoBanners.length === 0 ? (
                      <p className="text-sm text-gray-500 py-6 text-center">Aucun banner promotionnel créé</p>
                    ) : (
                      promoBanners.map((banner) => {
                        const isLocal = banner.imageUrl.startsWith('/');
                        const finalUrl = isLocal
                          ? `${api.defaults.baseURL.replace('/api', '')}${banner.imageUrl}`
                          : banner.imageUrl;

                        return (
                          <div key={banner._id} className="flex gap-4 p-3 rounded-xl border border-gray-100 items-start hover:shadow-sm transition-all">
                            <img
                              src={finalUrl}
                              alt="Banner Preview"
                              className="w-32 h-20 object-cover rounded-lg border border-gray-100 shrink-0 bg-gray-50"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate">Ordre: {banner.order}</p>
                              {banner.link && <p className="text-xs text-green-600 truncate mt-1">Lien: {banner.link}</p>}
                              <p className="text-[10px] text-gray-400 mt-2 truncate">{banner.imageUrl}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleDeleteBanner(banner._id)}
                              className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 shrink-0"
                            >
                              <DeleteIcon sx={{ fontSize: 16 }} />
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Add banner form */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 h-fit">
                  <h3 className="font-bold text-gray-900 mb-5">Ajouter un banner</h3>
                  <form onSubmit={handleCreateBanner} className="space-y-4">
                    
                    {/* File upload */}
                    <div className="rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 text-center">
                      <label className="mb-2 block text-xs font-semibold text-gray-700 text-left">Fichier image</label>
                      <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-4 text-center transition hover:border-green-300 hover:bg-green-50/50">
                        <span className="text-xs font-semibold text-gray-800">Importer une image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            setBannerFile(file || null);
                            setBannerPreview(file ? URL.createObjectURL(file) : '');
                          }}
                          className="hidden"
                        />
                      </label>
                      {bannerPreview && (
                        <div className="mt-3 overflow-hidden rounded-lg border border-gray-200 bg-white">
                          <img src={bannerPreview} alt="Preview" className="h-24 w-full object-cover" />
                        </div>
                      )}
                    </div>

                    <div className="text-center text-xs font-bold text-gray-400 my-1">— OU —</div>

                    {/* Image URL */}
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">Image URL</label>
                      <input
                        type="text"
                        placeholder="https://example.com/banner.jpg"
                        value={newBanner.imageUrl}
                        onChange={(e) => {
                          setNewBanner({ ...newBanner, imageUrl: e.target.value });
                          if (e.target.value) {
                            setBannerFile(null);
                            setBannerPreview('');
                          }
                        }}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none"
                      />
                    </div>

                    {/* Redirect link */}
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">Lien de redirection (Optionnel)</label>
                      <input
                        type="text"
                        placeholder="/products?category=soins-et-beaute"
                        value={newBanner.link}
                        onChange={(e) => setNewBanner({ ...newBanner, link: e.target.value })}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none"
                      />
                    </div>

                    {/* Order */}
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">Ordre d'affichage</label>
                      <input
                        type="number"
                        value={newBanner.order}
                        onChange={(e) => setNewBanner({ ...newBanner, order: Number(e.target.value) || 0 })}
                        className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={savingBanner}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:bg-gray-300 transition-all"
                    >
                      {savingBanner ? 'Enregistrement...' : 'Ajouter le banner'}
                    </button>
                  </form>
                </div>

              </div>

              {/* Standalone Double Banners Section */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5">
                <div className="flex items-center gap-2 mb-5 border-b border-gray-100 pb-3">
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 font-bold text-lg">
                    ✨
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Double Banners (Carousels)</h3>
                    <p className="text-xs text-gray-500">Gérer les listes de slides pour les carousels de gauche et de droite</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Left Carousel Manager */}
                  <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 space-y-6">
                    <div>
                      <h4 className="font-bold text-base text-gray-900 pb-2 border-b border-gray-200">Carousel Gauche</h4>
                    </div>

                    {/* Slides List */}
                    <div className="space-y-3">
                      <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Slides actuels</h5>
                      {(!doubleBanner.leftBanners || doubleBanner.leftBanners.length === 0) ? (
                        <p className="text-xs text-gray-400 italic py-2">Aucun slide à gauche</p>
                      ) : (
                        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                          {doubleBanner.leftBanners.map((slide) => {
                            const isLocal = slide.imageUrl.startsWith('/');
                            const finalUrl = isLocal
                              ? `${api.defaults.baseURL.replace('/api', '')}${slide.imageUrl}`
                              : slide.imageUrl;
                            return (
                              <div key={slide._id} className="flex items-center gap-3 p-2 rounded-lg border border-gray-100 bg-white shadow-xs">
                                <img src={finalUrl} alt="Left Slide" className="w-16 h-10 object-cover rounded-md border border-gray-100 bg-gray-50 shrink-0" />
                                <div className="flex-1 min-w-0">
                                  {slide.link && <p className="text-[10px] text-green-600 truncate">Lien: {slide.link}</p>}
                                  <p className="text-[9px] text-gray-400 truncate mt-0.5">{slide.imageUrl}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteSlide('left', slide._id)}
                                  className="rounded-lg p-1 text-gray-400 hover:bg-red-50 hover:text-red-600 shrink-0"
                                  title="Supprimer"
                                >
                                  <DeleteIcon sx={{ fontSize: 14 }} />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Add Slide Form */}
                    <div className="pt-4 border-t border-gray-200 space-y-4">
                      <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Ajouter un slide</h5>
                      
                      <div className="rounded-xl border border-dashed border-gray-200 bg-white p-4 text-center">
                        <label className="mb-2 block text-xs font-semibold text-gray-700 text-left">Fichier image</label>
                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-4 text-center transition hover:border-green-300 hover:bg-green-50/50">
                          <span className="text-xs font-semibold text-gray-800">Importer une image</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              setLeftNewFile(file || null);
                              setLeftNewPreview(file ? URL.createObjectURL(file) : '');
                            }}
                            className="hidden"
                          />
                        </label>
                        {leftNewPreview && (
                          <div className="mt-3 overflow-hidden rounded-lg border border-gray-200 bg-white">
                            <img src={leftNewPreview} alt="Left Preview" className="h-24 w-full object-cover" />
                          </div>
                        )}
                      </div>

                      <div className="text-center text-xs font-bold text-gray-400">— OU —</div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-700">Image URL</label>
                        <input
                          type="text"
                          placeholder="https://example.com/left-slide.jpg"
                          value={leftNewSlide.imageUrl}
                          onChange={(e) => {
                            setLeftNewSlide({ ...leftNewSlide, imageUrl: e.target.value });
                            if (e.target.value) {
                              setLeftNewFile(null);
                              setLeftNewPreview('');
                            }
                          }}
                          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-700">Lien de redirection</label>
                        <input
                          type="text"
                          placeholder="/products?category=soins-et-beaute"
                          value={leftNewSlide.link}
                          onChange={(e) => setLeftNewSlide({ ...leftNewSlide, link: e.target.value })}
                          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddSlide('left')}
                        disabled={savingLeftSlide}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:bg-gray-300 transition-all focus:outline-none focus:ring-2 focus:ring-green-500/20"
                      >
                        <SaveIcon sx={{ fontSize: 16 }} />
                        {savingLeftSlide ? 'Enregistrement...' : 'Ajouter à gauche'}
                      </button>
                    </div>
                  </div>

                  {/* Right Carousel Manager */}
                  <div className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 space-y-6">
                    <div>
                      <h4 className="font-bold text-base text-gray-900 pb-2 border-b border-gray-200">Carousel Droit</h4>
                    </div>

                    {/* Slides List */}
                    <div className="space-y-3">
                      <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Slides actuels</h5>
                      {(!doubleBanner.rightBanners || doubleBanner.rightBanners.length === 0) ? (
                        <p className="text-xs text-gray-400 italic py-2">Aucun slide à droite</p>
                      ) : (
                        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                          {doubleBanner.rightBanners.map((slide) => {
                            const isLocal = slide.imageUrl.startsWith('/');
                            const finalUrl = isLocal
                              ? `${api.defaults.baseURL.replace('/api', '')}${slide.imageUrl}`
                              : slide.imageUrl;
                            return (
                              <div key={slide._id} className="flex items-center gap-3 p-2 rounded-lg border border-gray-100 bg-white shadow-xs">
                                <img src={finalUrl} alt="Right Slide" className="w-16 h-10 object-cover rounded-md border border-gray-100 bg-gray-50 shrink-0" />
                                <div className="flex-1 min-w-0">
                                  {slide.link && <p className="text-[10px] text-green-600 truncate">Lien: {slide.link}</p>}
                                  <p className="text-[9px] text-gray-400 truncate mt-0.5">{slide.imageUrl}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteSlide('right', slide._id)}
                                  className="rounded-lg p-1 text-gray-400 hover:bg-red-50 hover:text-red-600 shrink-0"
                                  title="Supprimer"
                                >
                                  <DeleteIcon sx={{ fontSize: 14 }} />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Add Slide Form */}
                    <div className="pt-4 border-t border-gray-200 space-y-4">
                      <h5 className="text-xs font-bold text-gray-700 uppercase tracking-wider">Ajouter un slide</h5>
                      
                      <div className="rounded-xl border border-dashed border-gray-200 bg-white p-4 text-center">
                        <label className="mb-2 block text-xs font-semibold text-gray-700 text-left">Fichier image</label>
                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-4 text-center transition hover:border-green-300 hover:bg-green-50/50">
                          <span className="text-xs font-semibold text-gray-800">Importer une image</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              setRightNewFile(file || null);
                              setRightNewPreview(file ? URL.createObjectURL(file) : '');
                            }}
                            className="hidden"
                          />
                        </label>
                        {rightNewPreview && (
                          <div className="mt-3 overflow-hidden rounded-lg border border-gray-200 bg-white">
                            <img src={rightNewPreview} alt="Right Preview" className="h-24 w-full object-cover" />
                          </div>
                        )}
                      </div>

                      <div className="text-center text-xs font-bold text-gray-400">— OU —</div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-700">Image URL</label>
                        <input
                          type="text"
                          placeholder="https://example.com/right-slide.jpg"
                          value={rightNewSlide.imageUrl}
                          onChange={(e) => {
                            setRightNewSlide({ ...rightNewSlide, imageUrl: e.target.value });
                            if (e.target.value) {
                              setRightNewFile(null);
                              setRightNewPreview('');
                            }
                          }}
                          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-700">Lien de redirection</label>
                        <input
                          type="text"
                          placeholder="/products?category=bebe-et-maman"
                          value={rightNewSlide.link}
                          onChange={(e) => setRightNewSlide({ ...rightNewSlide, link: e.target.value })}
                          className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm focus:border-green-400 focus:outline-none"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddSlide('right')}
                        disabled={savingRightSlide}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:bg-gray-300 transition-all focus:outline-none focus:ring-2 focus:ring-green-500/20"
                      >
                        <SaveIcon sx={{ fontSize: 16 }} />
                        {savingRightSlide ? 'Enregistrement...' : 'Ajouter à droite'}
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* Popular Categories */}
          {activeSection === 'popular-categories' && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Catégories Populaires</h3>
                  <p className="text-xs text-gray-500">Gérez les images et les URLs des 6 catégories populaires de la page d'accueil.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {popularCategories.map((category) => {
                    const isLocal = category.image?.startsWith('/');
                    const finalUrl = isLocal
                      ? `${api.defaults.baseURL.replace('/api', '')}${category.image}`
                      : category.image;

                    return (
                      <div key={category._id} className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm space-y-4 hover:shadow-md transition-all flex flex-col justify-between">
                        <div className="space-y-3">
                          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-100 border border-gray-100">
                            <img 
                              src={finalUrl} 
                              alt={category.name} 
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-black/50 px-3 py-2 text-center backdrop-blur-xs">
                              <p className="text-sm font-bold text-white">{category.name}</p>
                            </div>
                          </div>
                          <div className="text-xs text-gray-500 space-y-1">
                            <p><span className="font-semibold">Lien :</span> {category.to}</p>
                            <p className="truncate"><span className="font-semibold">Image :</span> {category.image}</p>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-gray-100 space-y-4">
                          <div>
                            <label className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-1">Mettre à jour l'image (Fichier)</label>
                            <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-gray-200 bg-gray-50 py-2.5 text-center text-xs font-bold text-gray-700 transition hover:border-green-300 hover:bg-green-50/50">
                              <span>Importer un fichier</span>
                              <input 
                                type="file" 
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    handleUpdateCategoryLink(category._id, file);
                                  }
                                }}
                              />
                            </label>
                          </div>

                          <div className="text-center text-xs font-bold text-gray-400">— OU —</div>

                          <form 
                            onSubmit={async (e) => {
                              e.preventDefault();
                              const inputUrl = e.currentTarget.imageUrl.value.trim();
                              if (!inputUrl) return;
                              try {
                                const response = await api.put(`/promotions/popular-categories/${category._id}/image`, { imageUrl: inputUrl });
                                toast.success('Image mise à jour avec succès');
                                setPopularCategories(prev => 
                                  prev.map(cat => cat._id === category._id ? response.data.category : cat)
                                );
                                e.currentTarget.reset();
                              } catch (err) {
                                toast.error('Erreur lors de la mise à jour de l\'image');
                              }
                            }}
                            className="flex gap-2"
                          >
                            <input 
                              type="text" 
                              name="imageUrl"
                              placeholder="Image URL..."
                              className="flex-1 rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-xs focus:border-green-400 focus:outline-none"
                            />
                            <button 
                              type="submit" 
                              className="rounded-xl bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 transition-colors"
                            >
                              OK
                            </button>
                          </form>
                        </div>
                      </div>
                    );
                  })}
                </div>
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

          {!['dashboard', 'products', 'categories', 'popular-categories', 'subcategories', 'brands', 'orders', 'delivery', 'analytics', 'clients', 'b2b-requests', 'promotions', 'notifications', 'settings'].includes(activeSection) && (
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
