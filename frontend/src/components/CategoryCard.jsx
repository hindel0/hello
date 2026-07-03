import MedicationIcon from '@mui/icons-material/Medication';
import SpaIcon from '@mui/icons-material/Spa';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';

const categoryIcons = {
  medicaments: MedicationIcon,
  parapharmacie: SpaIcon,
  'soins-beaute': AutoAwesomeIcon,
  'soins-et-beaute': AutoAwesomeIcon,
  'bebe-maman': ChildCareIcon,
  'bebe-et-maman': ChildCareIcon,
  sante: HealthAndSafetyIcon,
  vitamines: FitnessCenterIcon,
  hygiene: HealthAndSafetyIcon,
  homme: FitnessCenterIcon,
};

export default function CategoryCard({ category, onClick }) {
  const slug = category.slug || category.name?.toLowerCase().replace(/\s+/g, '-');
  const Icon = categoryIcons[slug] || HealthAndSafetyIcon;

  return (
    <button
      type="button"
      onClick={onClick}
      className="premium-panel group flex w-full flex-col items-center justify-center gap-3 rounded-2xl p-5 text-gray-950 transition-all duration-300 hover:-translate-y-1 hover:border-[#21a67a]/60 hover:shadow-card-hover"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff0f6] text-[#c44473] ring-1 ring-pink-100 transition-colors group-hover:bg-[#0f6b55] group-hover:text-white">
        <Icon sx={{ fontSize: 22 }} />
      </div>
      <div className="text-center">
        <p className="text-sm font-bold leading-tight">{category.name}</p>
        {category.count !== undefined && (
          <p className="mt-0.5 text-xs text-gray-400">{category.count} produits</p>
        )}
      </div>
    </button>
  );
}
