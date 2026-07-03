import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import BusinessIcon from '@mui/icons-material/Business';
import BadgeIcon from '@mui/icons-material/Badge';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import PhoneIcon from '@mui/icons-material/Phone';
import MailIcon from '@mui/icons-material/Mail';
import LockIcon from '@mui/icons-material/Lock';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BrandLogo from '../components/BrandLogo';
import api from '../lib/api';

const initialForm = {
  pharmacyName: '',
  iceNumber: '',
  city: '',
  professionalPhone: '',
  email: '',
  password: '',
};

const fields = [
  { name: 'pharmacyName', label: 'Nom de la Parapharmacie', placeholder: 'Parapharmacie Al Amal', Icon: BusinessIcon },
  { name: 'iceNumber', label: "Numéro ICE (Identifiant Commun de l'Entreprise)", placeholder: '001234567000089', Icon: BadgeIcon },
  { name: 'city', label: 'Ville', placeholder: 'Casablanca', Icon: LocationCityIcon },
  { name: 'professionalPhone', label: 'Téléphone Professionnel', placeholder: '+212 522 000 000', Icon: PhoneIcon },
  { name: 'email', label: 'Email', placeholder: 'contact@parapharmacie.ma', Icon: MailIcon, type: 'email' },
  { name: 'password', label: 'Mot de passe', placeholder: '••••••••', Icon: LockIcon, type: 'password' },
];

export default function BusinessRegistration() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [iceError, setIceError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    const iceValue = (form.iceNumber || '').trim();
    const isIceValid = /^\d{15}$/.test(iceValue);

    if (!isIceValid) {
      setIceError("L'ICE doit contenir exactement 15 chiffres.");
      return;
    }

    setIceError('');
    setLoading(true);

    try {
      const payload = {
        nomParapharmacie: form.pharmacyName,
        ice: iceValue,
        ville: form.city,
        telephone: form.professionalPhone,
        email: form.email,
        password: form.password,
      };
      await api.post('/b2b-requests', payload);
      toast.success('Demande envoyée avec succès');
      setSubmitted(true);
      setForm(initialForm);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Erreur lors de l'envoi de la demande");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shop-shell min-h-screen">
      <section className="mx-auto grid min-h-[calc(100vh-180px)] max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="luxury-surface flex min-h-[360px] flex-col justify-between rounded-3xl p-8 text-white shadow-xl shadow-rose-200/40">
          <div>
            <BrandLogo size="lg" light className="mb-8" />
            <p className="text-xs font-black uppercase tracking-[0.2em] text-green-100">Espace Pro</p>
            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl">
              Devenir revendeur partenaire
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/85">
              Inscrivez votre parapharmacie pour demander un accès aux tarifs grossistes et aux conditions B2B.
            </p>
          </div>

          <div className="grid gap-3 text-sm font-semibold text-white/90">
            <span>Tarifs professionnels après vérification</span>
            <span>Minimum de commande : 12 unités par référence</span>
            <span>Compte business séparé du parcours client</span>
          </div>
        </div>

        <div className="premium-panel rounded-3xl p-6 shadow-sm sm:p-8">
          <div className="mb-7">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0f8a6a]">Formulaire B2B</p>
            <h2 className="mt-2 text-2xl font-black text-gray-950">Demande d'ouverture de compte</h2>
            <p className="mt-2 text-sm leading-6 text-gray-500">
              Votre demande sera examinée avant activation du statut professionnel vérifié.
            </p>
          </div>

          {submitted && (
            <div className="mb-5 rounded-2xl border border-green-100 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
              Demande reçue. Notre équipe vous contactera après vérification des informations.
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid gap-4">
            {fields.map(({ name, label, placeholder, Icon, type = 'text' }) => (
              <div key={name}>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">{label}</label>
                <div className="relative">
                  <Icon sx={{ fontSize: 16 }} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={type}
                    value={form[name]}
                    onChange={(event) => {
                      setForm((current) => ({ ...current, [name]: event.target.value }));
                      if (name === 'iceNumber') {
                        setIceError('');
                      }
                    }}
                    required={name !== 'iceNumber'}
                    placeholder={placeholder}
                    className="premium-input w-full rounded-xl py-3.5 pl-10 pr-4 text-sm transition-all focus:outline-none"
                  />
                </div>
                {name === 'iceNumber' && iceError && (
                  <p className="mt-1 text-xs font-semibold text-red-600">{iceError}</p>
                )}
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="luxury-button mt-2 flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-bold text-white shadow-lg transition-all disabled:bg-gray-300"
            >
              {loading ? <span className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" /> : <>Envoyer la demande <ArrowForwardIcon sx={{ fontSize: 16 }} /></>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Déjà client ? <Link to="/login" className="font-semibold text-green-600 hover:text-green-700">Se connecter</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
