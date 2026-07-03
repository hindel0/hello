import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { ProductProvider } from './context/ProductContext';
import { SettingsProvider } from './context/SettingsContext';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Subcategories from './pages/Subcategories';
import SubcategoryProducts from './pages/SubcategoryProducts';
import SearchResults from './pages/SearchResults';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import BusinessRegistration from './pages/BusinessRegistration';
import Dashboard from './pages/Dashboard';
import Wishlist from './pages/Wishlist';
import AdminDashboard from './pages/admin/AdminDashboard';
import NotFound from './pages/NotFound';
import ScrollToTop from './components/ScrollToTop';
import BackToTop from './components/BackToTop';
import WhatsAppButton from './components/WhatsAppButton';



function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </div>
  );
}

function AuthLayout({ children }) {
  return <div className="min-h-screen">{children}</div>;
}

function AdminLayout({ children }) {
  return <div className="min-h-screen">{children}</div>;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <SettingsProvider>
          <CartProvider>
            <WishlistProvider>
              <ProductProvider>
              <Toaster
                position="top-right"
                toastOptions={{
                  style: { borderRadius: '14px', background: '#111827', color: '#fff', fontSize: '14px', fontWeight: 500 },
                  success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
                  error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
                }}
              />
              <Routes>
              {/* Auth pages — no navbar/footer */}
              <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
              <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />

              {/* Admin — no standard navbar/footer */}
              <Route path="/admin/*" element={
                <AdminRoute>
                  <AdminLayout>
                    <AdminDashboard />
                  </AdminLayout>
                </AdminRoute>
              } />



              {/* Main app with Navbar + Footer */}
              <Route path="/" element={<Layout><Home /></Layout>} />
              <Route path="/espace-pro" element={<Layout><BusinessRegistration /></Layout>} />
              <Route path="/subcategories" element={<Layout><Subcategories /></Layout>} />
              <Route path="/search" element={<Layout><SearchResults /></Layout>} />
              <Route path="/:categorySlug/:subcategorySlug" element={<Layout><SubcategoryProducts /></Layout>} />
              <Route path="/products" element={<Layout><Products /></Layout>} />
              <Route path="/products/:id" element={<Layout><ProductDetail /></Layout>} />
              <Route path="/cart" element={<Layout><Cart /></Layout>} />
              <Route path="/wishlist" element={<Layout><Wishlist /></Layout>} />
              <Route path="/checkout" element={
                <Layout>
                  <ProtectedRoute><Checkout /></ProtectedRoute>
                </Layout>
              } />
              <Route path="/dashboard/*" element={
                <Layout>
                  <ProtectedRoute><Dashboard /></ProtectedRoute>
                </Layout>
              } />
              {/* 404 catch-all */}
              <Route path="*" element={<Layout><NotFound /></Layout>} />
              </Routes>
            </ProductProvider>
          </WishlistProvider>
        </CartProvider>
        </SettingsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
