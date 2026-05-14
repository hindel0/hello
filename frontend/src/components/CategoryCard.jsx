import React from 'react';

const categoryIcons = {
  'medicaments': '💊',
  'parapharmacie': '🧴',
  'soins-beaute': '✨',
  'bebe-maman': '🍼',
  'vitamines': '💪',
  'hygiene': '🌿',
};

const categoryColors = {
  'medicaments': 'from-blue-50 to-blue-100 border-blue-200 text-blue-700',
  'parapharmacie': 'from-purple-50 to-purple-100 border-purple-200 text-purple-700',
  'soins-beaute': 'from-pink-50 to-pink-100 border-pink-200 text-pink-700',
  'bebe-maman': 'from-orange-50 to-orange-100 border-orange-200 text-orange-700',
  'vitamines': 'from-yellow-50 to-yellow-100 border-yellow-200 text-yellow-700',
  'hygiene': 'from-green-50 to-green-100 border-green-200 text-green-700',
};

export default function CategoryCard({ category, onClick }) {
  const slug = category.slug || category.name?.toLowerCase().replace(/\s+/g, '-');
  const icon = categoryIcons[slug] || '🏥';
  const colorClass = categoryColors[slug] || 'from-gray-50 to-gray-100 border-gray-200 text-gray-700';

  return (
    <button
      onClick={onClick}
      className={`group relative flex flex-col items-center justify-center gap-3 p-5 rounded-2xl border bg-gradient-to-b ${colorClass} hover:shadow-lg hover:-translate-y-1 transition-all duration-300 w-full`}
    >
      <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold leading-tight">{category.name}</p>
        {category.count !== undefined && (
          <p className="text-xs opacity-60 mt-0.5">{category.count} produits</p>
        )}
      </div>
    </button>
  );
}
