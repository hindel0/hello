import React, { useState, useEffect } from 'react';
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
      className="fixed bottom-6 right-6 z-50 w-11 h-11 bg-green-600 hover:bg-green-700 text-white rounded-2xl shadow-lg shadow-green-200 flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
      aria-label="Retour en haut"
    >
      <KeyboardArrowUpIcon sx={{ fontSize: 22 }} />
    </button>
  );
}
