import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import MailIcon from '@mui/icons-material/Mail';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import toast from 'react-hot-toast';
import BrandLogo from '../components/BrandLogo';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email requis';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email invalide';
    if (!form.password) e.password = 'Mot de passe requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Bienvenue !');
      navigate('/');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Email ou mot de passe incorrect');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex">
      <div className="luxury-surface relative hidden overflow-hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12">
        <div className="relative z-10 text-center">
          <BrandLogo size="lg" light className="mb-8 justify-center" />
          <h2 className="sr-only">GoldPara</h2>
          <p className="text-green-100 text-lg mb-8">Votre santé, notre priorité.</p>
          <div className="grid grid-cols-2 gap-4 max-w-sm">
            {['50K+ Clients', '1,200+ Produits', 'Livraison 24h', '100% Sécurisé'].map(s => (
              <div key={s} className="rounded-2xl border border-white/15 bg-white/10 p-3 text-center text-sm font-semibold text-white backdrop-blur-sm">{s}</div>
            ))}
          </div>
        </div>
      </div>

      <div className="shop-shell flex flex-1 items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
              <BrandLogo size="sm" />
            </Link>
            <h1 className="text-3xl font-black text-gray-900 mb-2">Connexion</h1>
            <p className="text-gray-500">Bienvenue ! Connectez-vous à votre compte.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email</label>
              <div className="relative">
                <MailIcon sx={{ fontSize: 16 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="exemple@email.com"
                  className={`premium-input w-full rounded-xl py-3.5 pl-10 pr-4 text-sm transition-all focus:outline-none ${errors.email ? 'border-red-400 bg-red-50' : ''}`} />
              </div>
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-sm font-semibold text-gray-700">Mot de passe</label>
                <a href="#" className="text-xs text-green-600 hover:text-green-700 font-medium">Oublié ?</a>
              </div>
              <div className="relative">
                <LockIcon sx={{ fontSize: 16 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type={showPwd ? 'text' : 'password'} value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="••••••••"
                  className={`premium-input w-full rounded-xl py-3.5 pl-10 pr-12 text-sm transition-all focus:outline-none ${errors.password ? 'border-red-400 bg-red-50' : ''}`} />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPwd ? <VisibilityOffIcon sx={{ fontSize: 16 }} /> : <VisibilityIcon sx={{ fontSize: 16 }} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
            </div>

            <button type="submit" disabled={loading}
              className="luxury-button flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-bold text-white shadow-lg transition-all disabled:bg-gray-300">
              {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <>Se connecter <ArrowForwardIcon sx={{ fontSize: 16 }} /></>}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-6">
            Pas encore de compte ?{' '}<Link to="/register" className="text-green-600 font-semibold hover:text-green-700">Créer un compte</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
