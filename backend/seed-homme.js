/**
 * Seed ciblé — catégorie Homme (12 sous-catégories, 4 produits chacune).
 *
 * Usage :
 *   node seed-homme.js
 *   npm run seed:homme
 *
 * Prérequis : MONGO_URL dans backend/.env
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const Category = require('./models/Category');
const SubCategory = require('./models/SubCategory');
const Brand = require('./models/Brand');
const { slugify } = require('./services/slugService');

const CATEGORY_SLUG = 'homme';
const CATEGORY_NAME = 'Homme';

/** URLs publiques verifiees (beautytocare + Unsplash) */
const IMAGE_BY_TYPE = {
  shave: [
    'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-sensitive-shaving-foam-200ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/v/i/vichy-homme-anti-irritation-shaving-foam-200ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-homme-sensitive-shaving-foam-200ml.jpg',
    'https://images.unsplash.com/photo-1621607512210-7f1aa9e3c4e6?auto=format&fit=crop&w=800&q=85',
  ],
  aftershave: [
    'https://static.beautytocare.com/media/catalog/product/a/v/avene-men-after-shave-balm-75ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-aquaphor-repairing-ointment-45ml.jpg',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1608248543801-ba63b4c4cecb?auto=format&fit=crop&w=800&q=85',
  ],
  razor: [
    'https://static.beautytocare.com/media/catalog/product/g/i/gillette-fusion5-razor-2-blades.jpg',
    'https://images.unsplash.com/photo-1622286342621-4bd7861ffdb8?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1585232352056-725737985f77?auto=format&fit=crop&w=800&q=85',
  ],
  beard: [
    'https://static.beautytocare.com/media/catalog/product/c/e/cerave-hydrating-foaming-oil-cleanser-473ml.jpg',
    'https://images.unsplash.com/photo-1621607512210-7f1aa9e3c4e6?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=85',
  ],
  moisturise: [
    'https://static.beautytocare.com/media/catalog/product/c/e/cerave-facial-moisturising-lotion-52ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-toleriane-sensitive-fluid-40ml.jpg',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1608248543801-ba63b4c4cecb?auto=format&fit=crop&w=800&q=85',
  ],
  antiage: [
    'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-hydro-boost-water-gel-50ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-hyaluron-filler-moisture-booster-30ml.jpg',
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1617897903246-3f0c4b4b4b4b?auto=format&fit=crop&w=800&q=85',
  ],
  cleanse: [
    'https://static.beautytocare.com/media/catalog/product/c/e/cerave-hydrating-cleanser-normal-to-dry-skin-473ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-sebium-gel-moussant-200ml.jpg',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=85',
  ],
  eyes: [
    'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-hydro-boost-water-gel-50ml.jpg',
    'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1608248543801-ba63b4c4cecb?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85',
  ],
  shampoo: [
    'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-t-gel-therapeutic-shampoo-250ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-kerium-extra-gentle-physiological-shampoo-400ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-men-shower-gel-250ml.jpg',
    'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=85',
  ],
  antichute: [
    'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-multi-peptide-serum-for-hair-density-60ml.jpg',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=85',
  ],
  styling: [
    'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-men-shower-gel-250ml.jpg',
    'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1621607512210-7f1aa9e3c4e6?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1585232352056-725737985f77?auto=format&fit=crop&w=800&q=85',
  ],
  antidandruff: [
    'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-kerium-ds-shampoo-125ml.jpg',
    'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-t-gel-therapeutic-shampoo-250ml.jpg',
    'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=800&q=85',
    'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=800&q=85',
  ],
};

const pickImage = (type, index) => {
  const pool = IMAGE_BY_TYPE[type] || IMAGE_BY_TYPE.cleanse;
  return pool[index % pool.length];
};

const IMAGE_TYPE_BY_SUB = {
  'mousses-a-raser': 'shave',
  'apres-rasage': 'aftershave',
  rasoirs: 'razor',
  'soins-barbe': 'beard',
  'hydratants-visage-homme': 'moisturise',
  'anti-age-homme': 'antiage',
  'nettoyants-visage-homme': 'cleanse',
  'contour-yeux-homme': 'eyes',
  'shampoings-homme': 'shampoo',
  'anti-chute-homme': 'antichute',
  coiffants: 'styling',
  antipelliculaire: 'antidandruff',
};

const subCategoryMeta = [
  { name: 'Mousses a raser', slug: 'mousses-a-raser' },
  { name: 'Apres-rasage', slug: 'apres-rasage' },
  { name: 'Rasoirs', slug: 'rasoirs' },
  { name: 'Soins barbe', slug: 'soins-barbe' },
  { name: 'Hydratants visage homme', slug: 'hydratants-visage-homme' },
  { name: 'Anti-age homme', slug: 'anti-age-homme' },
  { name: 'Nettoyants visage homme', slug: 'nettoyants-visage-homme' },
  { name: 'Contour des yeux homme', slug: 'contour-yeux-homme' },
  { name: 'Shampoings homme', slug: 'shampoings-homme' },
  { name: 'Anti-chute homme', slug: 'anti-chute-homme' },
  { name: 'Coiffants', slug: 'coiffants' },
  { name: 'Antipelliculaire', slug: 'antipelliculaire' },
];

/**
 * Chaque produit : name, brand, subCategorySlug, price, description, ingredients
 */
const hommeProducts = [
  // ——— Rasage : Mousses à raser ———
  {
    name: 'Gillette Series Sensitive Mousse a Raser 250 ml',
    brand: 'Gillette',
    subCategorySlug: 'mousses-a-raser',
    price: 89,
    image: 'https://static.beautytocare.com/media/catalog/product/g/i/gillette-series-sensitive-shaving-foam-250ml.jpg',
    description: 'Mousse a raser enrichie en aloe vera pour les peaux sensibles. Texture onctueuse qui facilite le glissement de la lame et limite les irritations.',
    ingredients: 'Aqua, Palmitic Acid, Triethanolamine, Isopentane, Glycerin, Stearic Acid, Aloe Barbadensis Leaf Juice, Parfum.',
  },
  {
    name: 'Nivea Men Sensitive Mousse a Raser 200 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'mousses-a-raser',
    price: 79,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-sensitive-shaving-foam-200ml.jpg',
    description: 'Mousse a raser apaisante pour peaux sensibles. Formule sans alcool avec extrait de camomille pour un rasage confortable au quotidien.',
    ingredients: 'Aqua, Palmitic Acid, Triethanolamine, Glycerin, Chamomilla Recutita Extract, Panthenol, Parfum.',
  },
  {
    name: 'Vichy Homme Mousse a Raser Anti-Irritations 200 ml',
    brand: 'Vichy',
    subCategorySlug: 'mousses-a-raser',
    price: 99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBuQiDSgGcgsMElmc5Z63IWpzF8UBXnMJRuOI8EK50yw&s=10',
    description: 'Mousse a raser testee sous controle dermatologique. Protege la peau des micro-coupures et des sensations de feu du rasoir.',
    ingredients: 'Aqua, Palmitic Acid, Triethanolamine, Glycerin, Calcium Pantothenate, Vichy Volcanic Water, Parfum.',
  },
  {
    name: "L'Oreal Men Expert Hydra Sensitive Mousse a Raser 200 ml",
    brand: "L'Oreal Men Expert",
    subCategorySlug: 'mousses-a-raser',
    price: 85,
    image: 'https://static.beautytocare.com/media/catalog/product/l/-/l-oreal-men-expert-hydra-sensitive-shaving-foam-200ml.jpg',
    description: 'Mousse a raser hydratante pour hommes a la peau sensible. Laisse la peau douce et protegee apres le rasage.',
    ingredients: 'Aqua, Palmitic Acid, Triethanolamine, Glycerin, Aloe Vera, Wood Extract, Parfum.',
  },

  // ——— Rasage : Après-rasage ———
  {
    name: 'Nivea Men Sensitive Baume Apres-Rasage 100 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'apres-rasage',
    price: 95,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-sensitive-after-shave-balm-100ml.jpg',
    description: 'Baume apres-rasage 0% alcool pour peaux sensibles. Apaise immediatement et hydrate la peau pendant 24 heures.',
    ingredients: 'Aqua, Glycerin, Chamomilla Recutita Extract, Panthenol, Tocopheryl Acetate, Carbomer, Parfum.',
  },
  {
    name: 'Gillette Series Baume Apres-Rasage Sensitive 100 ml',
    brand: 'Gillette',
    subCategorySlug: 'apres-rasage',
    price: 89,
    image: 'https://static.beautytocare.com/media/catalog/product/g/i/gillette-series-sensitive-after-shave-balm-100ml.jpg',
    description: 'Baume apres-rasage apaisant pour peaux sensibles. Texture legere, fini non gras, ideal apres chaque rasage.',
    ingredients: 'Aqua, Glycerin, Aloe Barbadensis Leaf Juice, Panthenol, Allantoin, Parfum.',
  },
  {
    name: 'Vichy Homme Baume Apres-Rasage 75 ml',
    brand: 'Vichy',
    subCategorySlug: 'apres-rasage',
    price: 129,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-homme-after-shave-balm-75ml.jpg',
    description: 'Baume reparateur apres-rasage enrichi en eau thermale de Vichy. Reduit les rougeurs et renforce la barriere cutanee.',
    ingredients: 'Aqua, Glycerin, Vichy Volcanic Water, Calcium Pantothenate, Vitamin Cg, Parfum.',
  },
  {
    name: 'CeraVe Baume Apaisant Apres-Rasage 50 ml',
    brand: 'CeraVe',
    subCategorySlug: 'apres-rasage',
    price: 115,
    image: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-soothing-after-shave-balm-50ml.jpg',
    description: 'Baume apres-rasage aux ceramides et a la niacinamide. Restaure la barriere cutanee et calme les irritations du rasage.',
    ingredients: 'Aqua, Glycerin, Niacinamide, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid.',
  },

  // ——— Rasage : Rasoirs ———
  {
    name: 'Gillette Fusion5 Rasoir + 2 Lames',
    brand: 'Gillette',
    subCategorySlug: 'rasoirs',
    price: 159,
    image: 'https://static.beautytocare.com/media/catalog/product/g/i/gillette-fusion5-razor-2-blades.jpg',
    description: 'Rasoir 5 lames avec bande lubrifiante et precision trimmer. Rasage precis et confortable, meme sur les zones difficiles.',
    ingredients: 'Manche ergonomique, 5 lames anti-friction, bande lubrifiante ProGlide, trimmer de precision.',
  },
  {
    name: 'Gillette Mach3 Rasoir + 2 Lames',
    brand: 'Gillette',
    subCategorySlug: 'rasoirs',
    price: 129,
    image: 'https://static.beautytocare.com/media/catalog/product/g/i/gillette-mach3-razor-2-blades.jpg',
    description: 'Rasoir classique 3 lames pour un rasage net et durable. Manche antiderapant pour une prise en main sure.',
    ingredients: 'Manche ergonomique, 3 lames durables, bande lubrifiante.',
  },
  {
    name: 'Gillette Skinguard Sensitive Rasoir + 2 Lames',
    brand: 'Gillette',
    subCategorySlug: 'rasoirs',
    price: 149,
    image: 'https://static.beautytocare.com/media/catalog/product/g/i/gillette-skinguard-sensitive-razor-2-blades.jpg',
    description: 'Rasoir concu pour les peaux sensibles avec barriere protectrice entre les lames et la peau. Reduit les tiraillements.',
    ingredients: 'Manche ergonomique, 2 lames SkinGuard, bande lubrifiante, trimmer.',
  },
  {
    name: 'Wilkinson Hydro 5 Rasoir Homme',
    brand: 'Wilkinson',
    subCategorySlug: 'rasoirs',
    price: 119,
    image: 'https://static.beautytocare.com/media/catalog/product/w/i/wilkinson-hydro-5-razor.jpg',
    description: 'Rasoir 5 lames avec reservoir de gel hydratant integre. Chaque lame est protegee par une micro-bande protectrice.',
    ingredients: 'Manche ergonomique, 5 lames, reservoir gel hydratant, bandes protectrices.',
  },

  // ——— Rasage : Soins barbe ———
  {
    name: 'King C. Gillette Baume Barbe 100 ml',
    brand: 'Gillette',
    subCategorySlug: 'soins-barbe',
    price: 89,
    image: 'https://static.beautytocare.com/media/catalog/product/k/i/king-c-gillette-beard-balm-100ml.jpg',
    description: 'Baume nourrissant pour barbe et peau. Assouplit les poils, hydrate la peau sous la barbe et facilite le coiffage.',
    ingredients: 'Aqua, Shea Butter, Argan Oil, Beeswax, Panthenol, Glycerin, Parfum.',
  },
  {
    name: 'Proraso Baume Barbe Eucalyptus 100 ml',
    brand: 'Proraso',
    subCategorySlug: 'soins-barbe',
    price: 129,
    image: 'https://static.beautytocare.com/media/catalog/product/p/r/proraso-beard-balm-eucalyptus-100ml.jpg',
    description: 'Baume barbe italien a l huile d eucalyptus et de menthe. Nourrit la barbe et laisse un parfum frais et masculin.',
    ingredients: 'Aqua, Cetearyl Alcohol, Eucalyptus Globulus Oil, Menthol, Shea Butter, Glycerin.',
  },
  {
    name: 'Vichy Homme Soin Barbe Hydratant 50 ml',
    brand: 'Vichy',
    subCategorySlug: 'soins-barbe',
    price: 139,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-homme-beard-care-50ml.jpg',
    description: 'Soin hydratant pour barbe courte et longue. Adoucit les poils, apaise les demangeaisons et hydrate la peau.',
    ingredients: 'Aqua, Glycerin, Vichy Volcanic Water, Argan Oil, Panthenol, Parfum.',
  },
  {
    name: 'Nuxe Men Huile de Barbe 50 ml',
    brand: 'Nuxe Men',
    subCategorySlug: 'soins-barbe',
    price: 149,
    image: 'https://static.beautytocare.com/media/catalog/product/n/u/nuxe-men-beard-oil-50ml.jpg',
    description: 'Huile de barbe aux huiles vegetales precieuses. Nourrit, discipline et fait briller la barbe sans effet gras.',
    ingredients: 'Helianthus Annuus Seed Oil, Argania Spinosa Kernel Oil, Simmondsia Chinensis Seed Oil, Tocopherol, Parfum.',
  },

  // ——— Soins homme : Hydratants visage ———
  {
    name: 'Nivea Men Protect & Care Creme Hydratante 50 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'hydratants-visage-homme',
    price: 69,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-protect-care-moisturiser-50ml.jpg',
    description: 'Creme hydratante visage 24h pour hommes. Protege la peau des agressions externes et apporte un confort immediat.',
    ingredients: 'Aqua, Glycerin, Panthenol, Tocopheryl Acetate, Carbomer, Parfum.',
  },
  {
    name: 'Vichy Homme Hydra Mag C+ 50 ml',
    brand: 'Vichy',
    subCategorySlug: 'hydratants-visage-homme',
    price: 169,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-homme-hydra-mag-c-50ml.jpg',
    description: 'Fluide hydratant energisant a la vitamine C et au magnesium. Combat les signes de fatigue et hydrate 48h.',
    ingredients: 'Aqua, Glycerin, Magnesium PCA, Vitamin C, Vichy Volcanic Water, Hyaluronic Acid.',
  },
  {
    name: 'CeraVe Gel Hydratant Visage 52 ml',
    brand: 'CeraVe',
    subCategorySlug: 'hydratants-visage-homme',
    price: 145,
    image: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-facial-moisturising-lotion-52ml.jpg',
    description: 'Gel hydratant leger aux 3 ceramides essentielles et a l acide hyaluronique. Restaure la barriere cutanee sans fini gras.',
    ingredients: 'Aqua, Glycerin, Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid, Niacinamide.',
  },
  {
    name: 'La Roche-Posay Toleriane Dermallergo Fluide Homme 40 ml',
    brand: 'La Roche-Posay',
    subCategorySlug: 'hydratants-visage-homme',
    price: 179,
    image: 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-toleriane-sensitive-fluid-40ml.jpg',
    description: 'Fluide hydratant haute tolerance pour peaux sensibles et reactives. Apaise et renforce la peau fragilisee par le rasage.',
    ingredients: 'Aqua, Glycerin, Shea Butter, Niacinamide, Prebiotic Thermal Water, Ceramide NP.',
  },

  // ——— Soins homme : Anti-âge ———
  {
    name: 'Nivea Men Anti-Age Power Creme 50 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'anti-age-homme',
    price: 89,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-anti-age-power-cream-50ml.jpg',
    description: 'Creme anti-age pour hommes. Reduit visiblement les rides et raffermit la peau pour un teint plus jeune.',
    ingredients: 'Aqua, Glycerin, Creatine, Folic Acid, Magnesium, Tocopheryl Acetate, Parfum.',
  },
  {
    name: 'Vichy Homme Liftactiv Anti-Rides Anti-Fatigue 50 ml',
    brand: 'Vichy',
    subCategorySlug: 'anti-age-homme',
    price: 249,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-homme-liftactiv-anti-wrinkle-50ml.jpg',
    description: 'Soin anti-rides et anti-fatigue a l acide hyaluronique et a la vitamine C. Lisse les rides et redonne de l eclat.',
    ingredients: 'Aqua, Hyaluronic Acid, Vitamin C, Vichy Volcanic Water, Adenosine, Parfum.',
  },
  {
    name: "L'Oreal Men Expert Vita Lift Creme Anti-Rides 50 ml",
    brand: "L'Oreal Men Expert",
    subCategorySlug: 'anti-age-homme',
    price: 119,
    image: 'https://static.beautytocare.com/media/catalog/product/l/-/l-oreal-men-expert-vita-lift-anti-wrinkle-50ml.jpg',
    description: 'Creme anti-rides a la vitamine C et au magnesium. Combat les signes de l age et la fatigue cutanee.',
    ingredients: 'Aqua, Glycerin, Vitamin C, Magnesium, Hyaluronic Acid, Parfum.',
  },
  {
    name: 'Neutrogena Hydro Boost Anti-Age Serum 30 ml',
    brand: 'Neutrogena',
    subCategorySlug: 'anti-age-homme',
    price: 199,
    image: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-hydro-boost-water-gel-50ml.jpg',
    description: 'Serum hydratant a l acide hyaluronique pour une peau repulpee et lisse. Texture gel legere, absorption rapide.',
    ingredients: 'Aqua, Glycerin, Hyaluronic Acid, Dimethicone, Olive Extract, Parfum.',
  },

  // ——— Soins homme : Nettoyants visage ———
  {
    name: 'Nivea Men Deep Clean Gel Nettoyant Visage 100 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'nettoyants-visage-homme',
    price: 65,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-deep-clean-face-wash-100ml.jpg',
    description: 'Gel nettoyant purifiant qui elimine l exces de sebum et les impuretes. Laisse la peau propre et fraiche.',
    ingredients: 'Aqua, Cocamidopropyl Betaine, Glycerin, Charcoal Powder, Salicylic Acid, Parfum.',
  },
  {
    name: 'CeraVe Gel Moussant Nettoyant 236 ml',
    brand: 'CeraVe',
    subCategorySlug: 'nettoyants-visage-homme',
    price: 135,
    image: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-foaming-cleanser-236ml.jpg',
    description: 'Gel moussant nettoyant aux ceramides et a la niacinamide. Elimine l exces de sebum sans dessécher la peau.',
    ingredients: 'Aqua, Glycerin, Ceramide NP, Niacinamide, Hyaluronic Acid, Cocamidopropyl Hydroxysultaine.',
  },
  {
    name: 'Vichy Homme Nettoyant Visage Hydra Mag C 200 ml',
    brand: 'Vichy',
    subCategorySlug: 'nettoyants-visage-homme',
    price: 139,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-homme-hydra-mag-c-cleanser-200ml.jpg',
    description: 'Gel nettoyant energisant a la vitamine C. Purifie la peau et prepare le visage au rasage ou a l hydratation.',
    ingredients: 'Aqua, Glycerin, Vitamin C, Magnesium, Vichy Volcanic Water, Cocamidopropyl Betaine.',
  },
  {
    name: 'Bioderma Sebium Gel Moussant Actif Homme 200 ml',
    brand: 'Bioderma',
    subCategorySlug: 'nettoyants-visage-homme',
    price: 129,
    image: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-sebium-gel-moussant-200ml.jpg',
    description: 'Gel moussant purifiant pour peaux mixtes a grasses. Regule le sebum et nettoie en douceur sans dessecher.',
    ingredients: 'Aqua, Zinc Gluconate, Copper Sulfate, Ginkgo Biloba Extract, Coco-Glucoside, Parfum.',
  },

  // ——— Soins homme : Contour des yeux ———
  {
    name: 'Nivea Men Anti-Age Creme Yeux Q10 15 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'contour-yeux-homme',
    price: 79,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-q10-eye-cream-15ml.jpg',
    description: 'Creme contour des yeux au coenzyme Q10. Reduit les rides et les poches pour un regard plus jeune et repose.',
    ingredients: 'Aqua, Glycerin, Ubiquinone (Q10), Creatine, Tocopheryl Acetate, Parfum.',
  },
  {
    name: 'Vichy Homme Structure Force Yeux 15 ml',
    brand: 'Vichy',
    subCategorySlug: 'contour-yeux-homme',
    price: 199,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-homme-structure-force-eye-15ml.jpg',
    description: 'Soin contour des yeux anti-fatigue et anti-rides. Raffermit le regard et reduit les cernes.',
    ingredients: 'Aqua, Caffeine, Hyaluronic Acid, Vichy Volcanic Water, Adenosine, Parfum.',
  },
  {
    name: 'La Roche-Posay Hyalu B5 Yeux 15 ml',
    brand: 'La Roche-Posay',
    subCategorySlug: 'contour-yeux-homme',
    price: 209,
    image: 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-hyalu-b5-eye-cream-15ml.jpg',
    description: 'Creme yeux repulpante a l acide hyaluronique et a la vitamine B5. Corrige rides, poches et cernes.',
    ingredients: 'Aqua, Hyaluronic Acid, Vitamin B5, Madecassoside, Glycerin, Thermal Spring Water.',
  },
  {
    name: 'Neutrogena Hydro Boost Yeux 15 ml',
    brand: 'Neutrogena',
    subCategorySlug: 'contour-yeux-homme',
    price: 149,
    image: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-hydro-boost-eye-gel-15ml.jpg',
    description: 'Gel contour des yeux a l acide hyaluronique. Hydrate intensément et defatigue le regard.',
    ingredients: 'Aqua, Glycerin, Hyaluronic Acid, Dimethicone, Olive Extract.',
  },

  // ——— Cheveux homme : Shampoings ———
  {
    name: 'Nivea Men Strong Power Shampooing 250 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'shampoings-homme',
    price: 59,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-strong-power-shampoo-250ml.jpg',
    description: 'Shampooing fortifiant pour cheveux normaux. Nettoie en douceur et renforce la fibre capillaire.',
    ingredients: 'Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Guar Hydroxypropyltrimonium Chloride, Parfum.',
  },
  {
    name: 'Vichy Dercos Shampooing Energisant Homme 400 ml',
    brand: 'Vichy',
    subCategorySlug: 'shampoings-homme',
    price: 158,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-dercos-energising-shampoo-400ml.jpg',
    description: 'Shampooing energisant a l aminexil et a la vitamine B6. Fortifie le cuir chevelu et redonne vitalite aux cheveux.',
    ingredients: 'Aqua, Aminexil, Vitamin B6, Vichy Volcanic Water, Cocamidopropyl Betaine, Parfum.',
  },
  {
    name: 'Ducray Anaphase+ Shampooing Homme 200 ml',
    brand: 'Ducray',
    subCategorySlug: 'shampoings-homme',
    price: 129,
    image: 'https://static.beautytocare.com/media/catalog/product/d/u/ducray-anaphase-plus-shampoo-200ml.jpg',
    description: 'Shampooing complement anti-chute qui prepare le cuir chevelu au traitement. Fortifie et densifie la chevelure.',
    ingredients: 'Aqua, Ruscus Aculeatus Extract, Vitamin B6, Vitamin B8, Tocopheryl Acetate, Parfum.',
  },
  {
    name: 'Klorane Shampooing Quinquina 400 ml',
    brand: 'Klorane',
    subCategorySlug: 'shampoings-homme',
    price: 135,
    image: 'https://static.beautytocare.com/media/catalog/product/k/l/klorane-quinine-shampoo-400ml.jpg',
    description: 'Shampooing a la quinine et aux vitamines B. Stimule la croissance et fortifie les cheveux fatigues.',
    ingredients: 'Aqua, Cinchona Calisaya Bark Extract, Vitamin B5, Vitamin B6, Vitamin B8, Parfum.',
  },

  // ——— Cheveux homme : Anti-chute ———
  {
    name: 'Vichy Dercos Aminexil Clinical Homme 21 Ampoules',
    brand: 'Vichy',
    subCategorySlug: 'anti-chute-homme',
    price: 429,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-dercos-aminexil-clinical-21-ampoules.jpg',
    description: 'Traitement anti-chute en ampoules a l aminexil. Cible la chute de cheveux liee au stress et a la fatigue.',
    ingredients: 'Aqua, Aminexil, Vitamin PP, Vitamin B6, Vichy Volcanic Water, Parfum.',
  },
  {
    name: 'Ducray Creastim Reactiv Lotion Anti-Chute Homme 60 ml',
    brand: 'Ducray',
    subCategorySlug: 'anti-chute-homme',
    price: 329,
    image: 'https://static.beautytocare.com/media/catalog/product/d/u/ducray-creastim-reactiv-lotion-60ml.jpg',
    description: 'Lotion anti-chute reactive qui relance la pousse. A appliquer sur cuir chevelu sec ou humide sans rincage.',
    ingredients: 'Aqua, Neoruscine, Vitamin B5, Vitamin B6, Vitamin B8, Tocopheryl Acetate.',
  },
  {
    name: 'Nivea Men Shampooing Anti-Chute 250 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'anti-chute-homme',
    price: 89,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-anti-hair-loss-shampoo-250ml.jpg',
    description: 'Shampooing anti-chute qui fortifie les racines et reduit la chute liee a la casse. Usage frequent.',
    ingredients: 'Aqua, Caffeine, Taurine, Vitamin B3, Cocamidopropyl Betaine, Parfum.',
  },
  {
    name: 'Phyto Phytolium+ Traitement Anti-Chute Homme 12 Ampoules',
    brand: 'Phyto',
    subCategorySlug: 'anti-chute-homme',
    price: 349,
    image: 'https://static.beautytocare.com/media/catalog/product/p/h/phyto-phytolium-plus-12-ampoules.jpg',
    description: 'Traitement anti-chute a base d extraits vegetaux. Freine la chute et stimule la repousse des cheveux.',
    ingredients: 'Aqua, Grape Seed Extract, Rosemary Extract, Serenoa Serrulata Extract, Essential Oils.',
  },

  // ——— Cheveux homme : Coiffants ———
  {
    name: 'Nivea Men Styling Gel Fixation Forte 150 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'coiffants',
    price: 55,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-strong-hold-styling-gel-150ml.jpg',
    description: 'Gel coiffant fixation forte pour une tenue durable. Ne laisse pas de residus blancs et se rince facilement.',
    ingredients: 'Aqua, PVP, Carbomer, Panthenol, Glycerin, Parfum.',
  },
  {
    name: 'Vichy Dercos Gel Coiffant Fortifiant 150 ml',
    brand: 'Vichy',
    subCategorySlug: 'coiffants',
    price: 119,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-dercos-styling-gel-150ml.jpg',
    description: 'Gel coiffant fortifiant qui discipline la chevelure tout en respectant le cuir chevelu.',
    ingredients: 'Aqua, PVP, Aminexil, Vitamin B6, Vichy Volcanic Water, Parfum.',
  },
  {
    name: "L'Oreal Men Expert Fix & Strong Gel Coiffant 150 ml",
    brand: "L'Oreal Men Expert",
    subCategorySlug: 'coiffants',
    price: 69,
    image: 'https://static.beautytocare.com/media/catalog/product/l/-/l-oreal-men-expert-fix-strong-gel-150ml.jpg',
    description: 'Gel coiffant fixation forte pour un style structure et un fini naturel toute la journee.',
    ingredients: 'Aqua, PVP, Carbomer, Glycerin, Panthenol, Parfum.',
  },
  {
    name: 'Klorane Gel Coiffant Fibres de Lin 150 ml',
    brand: 'Klorane',
    subCategorySlug: 'coiffants',
    price: 109,
    image: 'https://static.beautytocare.com/media/catalog/product/k/l/klorane-flax-fiber-gel-150ml.jpg',
    description: 'Gel coiffant aux fibres de lin qui discipline et texturise les cheveux sans les alourdir.',
    ingredients: 'Aqua, Linum Usitatissimum Seed Extract, PVP, Glycerin, Parfum.',
  },

  // ——— Cheveux homme : Antipelliculaire ———
  {
    name: 'Nivea Men Shampooing Anti-Pelliculaire 250 ml',
    brand: 'Nivea Men',
    subCategorySlug: 'antipelliculaire',
    price: 65,
    image: 'https://static.beautytocare.com/media/catalog/product/n/i/nivea-men-anti-dandruff-shampoo-250ml.jpg',
    description: 'Shampooing antipelliculaire qui elimine les pellicules visibles et apaise les demangeaisons du cuir chevelu.',
    ingredients: 'Aqua, Piroctone Olamine, Zinc Pyrithione, Cocamidopropyl Betaine, Glycerin, Parfum.',
  },
  {
    name: 'Vichy Dercos Shampooing Anti-Pelliculaire Homme 390 ml',
    brand: 'Vichy',
    subCategorySlug: 'antipelliculaire',
    price: 159,
    image: 'https://static.beautytocare.com/media/catalog/product/v/i/vichy-dercos-anti-dandruff-shampoo-390ml.jpg',
    description: 'Shampooing traitant antipelliculaire a l ichthyol pale. Elimine les pellicules des la premiere utilisation.',
    ingredients: 'Aqua, Selenium Sulfide, Ichthyol Pale, Vichy Volcanic Water, Cocamidopropyl Betaine.',
  },
  {
    name: 'Ducray Kelual DS Shampooing Traitant 100 ml',
    brand: 'Ducray',
    subCategorySlug: 'antipelliculaire',
    price: 129,
    image: 'https://static.beautytocare.com/media/catalog/product/d/u/ducray-kelual-ds-shampoo-100ml.jpg',
    description: 'Shampooing traitant antipelliculaire et anti-demangeaisons. Efficace contre les pellicules grasses et seche.',
    ingredients: 'Aqua, Ketoconazole, Cyclopirox Olamine, Zinc Pyrithione, Glycerin, Parfum.',
  },
  {
    name: 'La Roche-Posay Kerium DS Shampooing 125 ml',
    brand: 'La Roche-Posay',
    subCategorySlug: 'antipelliculaire',
    price: 139,
    image: 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-kerium-ds-shampoo-125ml.jpg',
    description: 'Shampooing antipelliculaire intensif pour cuir chevelu irrité. Apaise et elimine les pellicules persistantes.',
    ingredients: 'Aqua, Selenium Sulfide, Zinc Pyrithione, Thermal Spring Water, Glycerin, Parfum.',
  },
];

const ensureCategory = async () => {
  let category = await Category.findOne({ slug: CATEGORY_SLUG });
  if (!category) {
    category = await Category.create({
      name: CATEGORY_NAME,
      slug: CATEGORY_SLUG,
      image: 'https://images.unsplash.com/photo-1621607512210-7f1aa9e3c4e6?auto=format&fit=crop&w=800&q=85',
      status: true,
    });
    console.log(`Categorie creee : ${CATEGORY_NAME}`);
  }
  return category;
};

const ensureSubCategories = async (categoryId) => {
  const map = new Map();
  for (const meta of subCategoryMeta) {
    let sub = await SubCategory.findOne({ slug: meta.slug });
    if (!sub) {
      sub = await SubCategory.create({
        name: meta.name,
        slug: meta.slug,
        category: categoryId,
        image: `https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=85`,
        status: true,
      });
      console.log(`Sous-categorie creee : ${meta.name}`);
    }
    map.set(meta.slug, sub);
  }
  return map;
};

const ensureBrands = async (brandNames, categoryId) => {
  const map = new Map();
  for (const name of brandNames) {
    const slug = slugify(name);
    let brand = await Brand.findOne({ slug });
    if (!brand) {
      brand = await Brand.create({
        name,
        slug,
        description: `${name} — marque de soins et hygiene masculine.`,
        category: categoryId,
        status: true,
      });
      console.log(`Marque creee : ${name}`);
    }
    map.set(name, brand);
  }
  return map;
};

const buildProductDoc = (item, index, categoryDoc, subCategoryDoc, brandDoc, subIndex) => {
  const price = item.price;
  const hasPromo = index % 4 === 0;
  const imageType = IMAGE_TYPE_BY_SUB[item.subCategorySlug] || 'cleanse';
  const image = pickImage(imageType, subIndex);

  return {
    name: item.name,
    description: item.description,
    ingredients: item.ingredients,
    price,
    wholesalePrice: Math.round(price * 0.78),
    originalPrice: hasPromo ? price + 20 : null,
    category: CATEGORY_NAME,
    categories: [categoryDoc._id],
    subCategories: [subCategoryDoc._id],
    brand: brandDoc?._id || null,
    image,
    images: [image],
    stock: 15 + (index % 10) * 3,
    rating: Number((4.2 + (index % 7) / 10).toFixed(1)),
    numReviews: 6 + (index % 15),
    tags: [CATEGORY_SLUG, item.subCategorySlug, slugify(item.brand)],
    isFeatured: index % 12 === 0,
    isNew: index % 8 === 0,
    isActive: true,
  };
};

async function seedHomme() {
  if (!process.env.MONGO_URL) {
    console.error('MONGO_URL manquant dans backend/.env');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connecte a MongoDB Atlas');

    const categoryDoc = await ensureCategory();
    const subCategoryMap = await ensureSubCategories(categoryDoc._id);

    const brandNames = [...new Set(hommeProducts.map((p) => p.brand))];
    const brandMap = await ensureBrands(brandNames, categoryDoc._id);

    const hommeSubCategoryIds = [...subCategoryMap.values()].map((s) => s._id);
    const deleted = await Product.deleteMany({
      categories: categoryDoc._id,
      subCategories: { $in: hommeSubCategoryIds },
    });
    console.log(`${deleted.deletedCount} anciens produits Homme supprimes`);

    const subIndexCounter = {};
    const docs = hommeProducts.map((item, index) => {
      const subIndex = subIndexCounter[item.subCategorySlug] || 0;
      subIndexCounter[item.subCategorySlug] = subIndex + 1;
      const subCategoryDoc = subCategoryMap.get(item.subCategorySlug);
      const brandDoc = brandMap.get(item.brand);
      return buildProductDoc(item, index, categoryDoc, subCategoryDoc, brandDoc, subIndex);
    });

    await Product.insertMany(docs);

    const bySub = hommeProducts.reduce((acc, p) => {
      acc[p.subCategorySlug] = (acc[p.subCategorySlug] || 0) + 1;
      return acc;
    }, {});

    console.log('\n--- Resume ---');
    console.log(`Produits inseres : ${docs.length}`);
    Object.entries(bySub).forEach(([slug, count]) => {
      console.log(`  ${slug} : ${count} produit(s)`);
    });
    console.log('Seed Homme termine avec succes');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Erreur seed Homme :', err);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seedHomme();
