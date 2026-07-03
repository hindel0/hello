import { useState, useEffect } from 'react';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="luxury-button fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
      aria-label="Retour en haut"
    >
      <KeyboardArrowUpIcon sx={{ fontSize: 22 }} />
    </button>
  );
}
