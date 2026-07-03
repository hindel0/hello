import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useSettings } from '../context/SettingsContext';

export default function WhatsAppButton() {
  const { settings } = useSettings();

  // Clean phone number: remove all non-digits.
  // Default to a mockup phone format if empty (e.g., '212522000000').
  const rawPhone = settings.phone || '+212 522 000 000';
  const digitsOnly = rawPhone.replace(/\D/g, '');
  
  // Format link using https://wa.me/<number>
  const whatsappUrl = `https://wa.me/${digitsOnly}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:bg-[#20ba5a] active:scale-95 group focus:outline-none focus:ring-4 focus:ring-green-400/30"
    >
      <WhatsAppIcon sx={{ fontSize: 28 }} className="animate-pulse" />
      
      {/* Tooltip on hover */}
      <span className="absolute right-16 scale-0 rounded-xl bg-gray-900 px-3 py-2 text-xs font-semibold text-white transition-all duration-200 group-hover:scale-100 whitespace-nowrap shadow-md">
        Support WhatsApp
      </span>
    </a>
  );
}
