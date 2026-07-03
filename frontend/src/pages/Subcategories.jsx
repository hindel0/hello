import { Link } from 'react-router-dom';
import { categoryPath, itemPath, menuCategories, sectionPath } from '../data/taxonomy';

export default function Subcategories() {
  return (
    <div className="shop-shell min-h-screen">
      <div className="page-hero">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="mb-2 text-sm font-black uppercase tracking-[0.18em] text-[#9a7400]">
            Sous-catégories
          </p>
          <h1 className="text-2xl font-black text-gray-950 md:text-3xl">
            Explorer par rayon
          </h1>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-8 sm:px-6 lg:px-8">
        {menuCategories.map((category) => (
          <section key={category.slug} className="premium-panel rounded-2xl p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-black text-gray-950">{category.label}</h2>
              <Link
                to={categoryPath(category.slug)}
                className="luxury-button rounded-xl px-4 py-2 text-sm font-bold text-white transition-colors"
              >
                Voir tout
              </Link>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {category.sections.map((section) => (
                <div key={section.slug} className="rounded-xl bg-[#fff7f5] p-3 ring-1 ring-[#eadfbd]">
                  <Link
                    to={sectionPath(category.slug, section.slug)}
                    className="mb-2 flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-black text-gray-950 transition-colors hover:bg-white hover:text-green-800"
                  >
                    {section.label}
                  </Link>

                  <div className="grid gap-1.5">
                    {section.items.map((item) => (
                      <Link
                        key={item.slug}
                        to={itemPath(category.slug, item.slug)}
                        className="flex min-h-11 items-center rounded-lg bg-white px-3 py-2 text-sm font-semibold text-gray-600 transition-colors hover:bg-green-50 hover:text-green-800"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
