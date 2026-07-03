import { menuCategories } from './taxonomy.js';

const requestedBrands = [
  'La Roche-Posay',
  'CeraVe',
  'Eucerin',
  'The Ordinary',
  'Neutrogena',
  'Le Petit Marseillais',
  'Mixa',
  'Avene',
  'Yves Rocher',
  'Bioderma',
];

const brandLines = {
  'La Roche-Posay': {
    hair: 'Kerium',
    face: 'Toleriane',
    body: 'Lipikar',
    baby: 'Lipikar Baby',
    health: 'Cicaplast',
    hygiene: 'Lipikar',
    dental: 'Soin Expert',
    protection: 'Anthelios',
    men: 'Toleriane Homme',
  },
  CeraVe: {
    hair: 'Hydrating Care',
    face: 'Hydrating',
    body: 'Moisturising',
    baby: 'Baby Moisturising',
    health: 'Healing Care',
    hygiene: 'Hydrating Cleanser',
    dental: 'Daily Care',
    protection: 'Healing Care',
    men: 'Facial Moisturising',
  },
  Eucerin: {
    hair: 'DermoCapillaire',
    face: 'DermatoCLEAN',
    body: 'pH5',
    baby: 'Aquaphor Baby',
    health: 'Aquaphor',
    hygiene: 'pH5',
    dental: 'Sensitive Care',
    protection: 'Aquaphor',
    men: 'Hyaluron-Filler Homme',
  },
  'The Ordinary': {
    hair: 'Natural Moisturizing Factors',
    face: 'Niacinamide',
    body: 'Natural Moisturizing Factors',
    baby: 'Squalane',
    health: 'Barrier Support',
    hygiene: 'Glycolipid Cleanser',
    dental: 'Daily Support',
    protection: 'Squalane Cleanser',
    men: 'Multi-Peptide',
  },
  Neutrogena: {
    hair: 'T/Gel',
    face: 'Hydro Boost',
    body: 'Norwegian Formula',
    baby: 'Pure & Free Baby',
    health: 'Norwegian Formula',
    hygiene: 'Deep Clean',
    dental: 'Daily Care',
    protection: 'Hydro Boost',
    men: 'Men Hydro Boost',
  },
  'Le Petit Marseillais': {
    hair: 'Nutrition',
    face: 'Fraicheur de Provence',
    body: 'Extra Doux',
    baby: 'Douceur Bebe',
    health: 'Soin Douceur',
    hygiene: 'Extra Doux',
    dental: 'Fraicheur',
    protection: 'Douceur',
    men: 'Homme Cedre',
  },
  Mixa: {
    hair: 'Nutrition Sensible',
    face: 'Anti-Secheresse',
    body: 'Intensif Peaux Seches',
    baby: 'Bebe',
    health: 'Cica-Reparation',
    hygiene: 'Surgras',
    dental: 'Sensitive Care',
    protection: 'Cica',
    men: 'Soin Peaux Sensibles',
  },
  Avene: {
    hair: 'Gentle Care',
    face: 'Cleanance',
    body: 'XeraCalm A.D',
    baby: 'Pediatril',
    health: 'Cicalfate+',
    hygiene: 'XeraCalm',
    dental: 'Sensitive Care',
    protection: 'Cicalfate',
    men: 'Men',
  },
  'Yves Rocher': {
    hair: 'Soin Vegetal Capillaire',
    face: 'Pure Menthe',
    body: 'Bain de Nature',
    baby: 'Pure Calendula',
    health: 'Botanical Care',
    hygiene: 'Bain de Nature',
    dental: 'Fraicheur Vegetale',
    protection: 'Monoï',
    men: 'Homme Sensitive',
  },
  Bioderma: {
    hair: 'Node',
    face: 'Sensibio',
    body: 'Atoderm',
    baby: 'ABCDerm',
    health: 'Cicabio',
    hygiene: 'Atoderm',
    dental: 'Daily Care',
    protection: 'Photoderm',
    men: 'Sebium Homme',
  },
};

const imageByFamilyAndBrand = {
  hair: {
    'La Roche-Posay': 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-kerium-extra-gentle-physiological-shampoo-400ml.jpg',
    CeraVe: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-hydrating-foaming-oil-cleanser-473ml.jpg',
    Eucerin: 'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-dermocapillaire-calming-urea-shampoo-250ml.jpg',
    'The Ordinary': 'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-natural-moisturizing-factors-ha-scalp-serum-60ml.jpg',
    Neutrogena: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-t-gel-therapeutic-shampoo-250ml.jpg',
    'Le Petit Marseillais': 'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-shampooing-nutrition-lait-de-karite-miel-250ml.jpg',
    Mixa: 'https://static.beautytocare.com/media/catalog/product/m/i/mixa-intensive-nutrition-body-milk-400ml.jpg',
    Avene: 'https://static.beautytocare.com/media/catalog/product/a/v/avene-gentle-shampoo-200ml.jpg',
    'Yves Rocher': 'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-gentle-shampoo-300ml.jpg',
    Bioderma: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-node-fluid-shampoo-400ml.jpg',
  },
  face: {
    'La Roche-Posay': 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-toleriane-dermo-cleanser-400ml.jpg',
    CeraVe: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-hydrating-cleanser-normal-to-dry-skin-473ml.jpg',
    Eucerin: 'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-dermatoclean-hyaluron-cleansing-gel-200ml.jpg',
    'The Ordinary': 'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-niacinamide-10-zinc-1-30ml.jpg',
    Neutrogena: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-hydro-boost-water-gel-50ml.jpg',
    'Le Petit Marseillais': 'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-extra-doux-shower-cream-250ml.jpg',
    Mixa: 'https://static.beautytocare.com/media/catalog/product/m/i/mixa-anti-dryness-rich-body-milk-400ml.jpg',
    Avene: 'https://static.beautytocare.com/media/catalog/product/a/v/avene-cleanance-cleansing-gel-400ml.jpg',
    'Yves Rocher': 'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-pure-menthe-purifying-cleansing-gel-125ml.jpg',
    Bioderma: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-sensibio-h2o-micellar-water-500ml.jpg',
  },
  body: {
    'La Roche-Posay': 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-lipikar-lait-body-milk-750ml.jpg',
    CeraVe: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-moisturising-cream-454g.jpg',
    Eucerin: 'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-ph5-lotion-400ml.jpg',
    'The Ordinary': 'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-natural-moisturizing-factors-ha-100ml.jpg',
    Neutrogena: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-deep-moisture-body-lotion-400ml.jpg',
    'Le Petit Marseillais': 'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-extra-doux-shower-cream-650ml.jpg',
    Mixa: 'https://static.beautytocare.com/media/catalog/product/m/i/mixa-intensive-dry-skin-body-milk-400ml.jpg',
    Avene: 'https://static.beautytocare.com/media/catalog/product/a/v/avene-xeracalm-a-d-lipid-replenishing-balm-400ml.jpg',
    'Yves Rocher': 'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-bain-de-nature-body-lotion-390ml.jpg',
    Bioderma: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-atoderm-cream-ultra-500ml.jpg',
  },
  baby: {
    'La Roche-Posay': 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-lipikar-syndet-ap-plus-400ml.jpg',
    CeraVe: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-baby-moisturizing-lotion-237ml.jpg',
    Eucerin: 'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-aquaphor-baby-healing-ointment-85g.jpg',
    'The Ordinary': 'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-100-plant-derived-squalane-30ml.jpg',
    Neutrogena: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-pure-free-baby-sunscreen-spf50-88ml.jpg',
    'Le Petit Marseillais': 'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-extra-doux-shower-cream-250ml.jpg',
    Mixa: 'https://static.beautytocare.com/media/catalog/product/m/i/mixa-bebe-lait-de-toilette-500ml.jpg',
    Avene: 'https://static.beautytocare.com/media/catalog/product/a/v/avene-cicalfate-restorative-protective-cream-100ml.jpg',
    'Yves Rocher': 'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-pure-calendula-balm-100ml.jpg',
    Bioderma: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-abcderm-gentle-cleansing-gel-1l.jpg',
  },
  health: {
    'La Roche-Posay': 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-cicaplast-baume-b5-plus-100ml.jpg',
    CeraVe: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-healing-ointment-88ml.jpg',
    Eucerin: 'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-aquaphor-repairing-ointment-45ml.jpg',
    'The Ordinary': 'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-soothing-barrier-support-serum-30ml.jpg',
    Neutrogena: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-norwegian-formula-concentrated-hand-cream-unscented-50ml.jpg',
    'Le Petit Marseillais': 'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-extra-doux-shower-cream-250ml.jpg',
    Mixa: 'https://static.beautytocare.com/media/catalog/product/m/i/mixa-cica-repair-body-lotion-400ml.jpg',
    Avene: 'https://static.beautytocare.com/media/catalog/product/a/v/avene-cicalfate-restorative-protective-cream-100ml.jpg',
    'Yves Rocher': 'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-repair-hand-cream-75ml.jpg',
    Bioderma: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-cicabio-cream-100ml.jpg',
  },
  hygiene: {
    'La Roche-Posay': 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-lipikar-washing-gel-750ml.jpg',
    CeraVe: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-hydrating-cleanser-normal-to-dry-skin-473ml.jpg',
    Eucerin: 'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-ph5-shower-oil-400ml.jpg',
    'The Ordinary': 'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-glycolipid-cream-cleanser-150ml.jpg',
    Neutrogena: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-deep-clean-facial-cleanser-200ml.jpg',
    'Le Petit Marseillais': 'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-extra-doux-shower-cream-650ml.jpg',
    Mixa: 'https://static.beautytocare.com/media/catalog/product/m/i/mixa-surgras-shower-gel-250ml.jpg',
    Avene: 'https://static.beautytocare.com/media/catalog/product/a/v/avene-xeracalm-a-d-cleansing-oil-400ml.jpg',
    'Yves Rocher': 'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-bain-de-nature-shower-gel-400ml.jpg',
    Bioderma: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-atoderm-shower-gel-1l.jpg',
  },
  protection: {
    'La Roche-Posay': 'https://novapara.ma/cdn/shop/files/LRP-8-nova-para-pharmacie-maroc-prix-livraison.webp?v=1761835906',
    CeraVe: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-facial-moisturising-lotion-spf50-52ml.jpg',
    Eucerin: 'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-sun-oil-control-gel-cream-dry-touch-spf50-50ml.jpg',
    'The Ordinary': 'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-mineral-uv-filters-spf30-with-antioxidants-50ml.jpg',
    Neutrogena: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-hydro-boost-water-gel-lotion-spf50-88ml.jpg',
    'Le Petit Marseillais': 'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-shower-gel-250ml.jpg',
    Mixa: 'https://static.beautytocare.com/media/catalog/product/m/i/mixa-cica-repair-body-lotion-400ml.jpg',
    Avene: 'https://static.beautytocare.com/media/catalog/product/a/v/avene-sunsimed-ka-spf50-plus-80ml.jpg',
    'Yves Rocher': 'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-solaire-peau-parfaite-spf50-50ml.jpg',
    Bioderma: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-photoderm-aquafluide-spf50-40ml.jpg',
  },
  men: {
    'La Roche-Posay': 'https://static.beautytocare.com/media/catalog/product/l/a/la-roche-posay-toleriane-sensitive-fluid-40ml.jpg',
    CeraVe: 'https://static.beautytocare.com/media/catalog/product/c/e/cerave-facial-moisturising-lotion-52ml.jpg',
    Eucerin: 'https://static.beautytocare.com/media/catalog/product/e/u/eucerin-hyaluron-filler-moisture-booster-30ml.jpg',
    'The Ordinary': 'https://static.beautytocare.com/media/catalog/product/t/h/the-ordinary-multi-peptide-serum-for-hair-density-60ml.jpg',
    Neutrogena: 'https://static.beautytocare.com/media/catalog/product/n/e/neutrogena-hydro-boost-water-gel-50ml.jpg',
    'Le Petit Marseillais': 'https://static.beautytocare.com/media/catalog/product/l/e/le-petit-marseillais-men-shower-gel-250ml.jpg',
    Mixa: 'https://static.beautytocare.com/media/catalog/product/m/i/mixa-cica-repair-body-lotion-400ml.jpg',
    Avene: 'https://static.beautytocare.com/media/catalog/product/a/v/avene-men-after-shave-balm-75ml.jpg',
    'Yves Rocher': 'https://static.beautytocare.com/media/catalog/product/y/v/yves-rocher-homme-sensitive-shaving-foam-200ml.jpg',
    Bioderma: 'https://static.beautytocare.com/media/catalog/product/b/i/bioderma-sebium-gel-moussant-200ml.jpg',
  },
};

const subCategoryProfiles = {
  shampoings: ['hair', 'Shampooing doux fortifiant', '200 ml', 95],
  'apres-shampoings': ['hair', 'Apres-shampooing demelant nutrition', '200 ml', 105],
  masques: ['hair', 'Masque reparateur nutrition intense', '200 ml', 145],
  'soins-anti-chute': ['hair', 'Lotion anti-chute fortifiante', '100 ml', 249],
  colorations: ['hair', 'Coloration soin sans ammoniaque', '1 kit', 119],
  nettoyants: ['face', 'Gel nettoyant visage peaux sensibles', '400 ml', 139],
  hydratants: ['face', 'Creme hydratante visage et corps', '50 ml', 155],
  serums: ['face', 'Serum concentre eclat et hydratation', '30 ml', 219],
  'anti-age': ['face', 'Creme anti-age fermete rides', '50 ml', 259],
  'protection-solaire': ['protection', 'Fluide solaire invisible SPF50+', '50 ml', 175],
  laits: ['body', 'Lait corps nourrissant peaux seches', '400 ml', 149],
  huiles: ['body', 'Huile lavante relipidante', '400 ml', 169],
  gommages: ['body', 'Gommage doux corps peau sensible', '200 ml', 135],
  'mains-pieds': ['health', 'Creme mains et pieds reparatrice', '75 ml', 75],
  minceur: ['body', 'Gel corps tonifiant silhouette', '200 ml', 199],
  'change-bebe': ['baby', 'Creme change bebe protectrice', '100 ml', 85],
  'toilette-bebe': ['baby', 'Gel lavant bebe corps et cheveux', '500 ml', 115],
  'soins-peau-bebe': ['baby', 'Lait hydratant bebe peau sensible', '300 ml', 125],
  'biberons-tetines': ['baby', 'Biberon anti-colique debit moyen', '260 ml', 99],
  'nutrition-bebe': ['baby', 'Cereales bebe nutrition douce', '400 g', 79],
  grossesse: ['health', 'Complexe grossesse vitamines et mineraux', '30 capsules', 159],
  allaitement: ['health', 'Soin allaitement apaisant', '40 ml', 105],
  'soins-vergetures': ['body', 'Creme vergetures elasticite', '150 ml', 169],
  'complements-maman': ['health', 'Complement maman energie', '30 capsules', 149],
  'securite-bebe': ['baby', 'Kit securite bebe maison', '1 kit', 129],
  'repas-bebe': ['baby', 'Set repas bebe ergonomique', '1 kit', 119],
  'sommeil-bebe': ['baby', 'Routine sommeil bebe apaisante', '125 ml', 105],
  'hygiene-maman': ['hygiene', 'Soin hygiene intime maman', '250 ml', 89],
  vitamines: ['health', 'Multivitamines vitalite', '30 comprimes', 129],
  mineraux: ['health', 'Magnesium marin fatigue', '60 gelules', 139],
  immunite: ['health', 'Complexe immunite vitamine C zinc', '30 comprimes', 149],
  'sommeil-stress': ['health', 'Formule sommeil et stress', '30 comprimes', 119],
  pansements: ['health', 'Pansements protecteurs assortis', '40 unites', 39],
  desinfectants: ['health', 'Spray desinfectant antiseptique', '100 ml', 59],
  'douleurs-musculaires': ['health', 'Gel musculaire apaisant', '100 ml', 89],
  thermometres: ['health', 'Thermometre digital familial', '1 unite', 199],
  tensiometres: ['health', 'Tensiometre bras automatique', '1 unite', 449],
  glycemie: ['health', 'Kit glycemie lecteur et bandelettes', '1 kit', 249],
  orthopedie: ['health', 'Support orthopedique maintien', '1 unite', 199],
  aerosols: ['health', 'Nebuliseur aerosol familial', '1 unite', 599],
  'gels-douche': ['hygiene', 'Gel douche surgras extra doux', '500 ml', 89],
  savons: ['hygiene', 'Pain dermatologique surgras', '100 g', 49],
  deodorants: ['hygiene', 'Deodorant douceur 48h', '50 ml', 79],
  'hygiene-intime': ['hygiene', 'Soin lavant intime apaisant', '250 ml', 89],
  dentifrices: ['hygiene', 'Dentifrice protection caries', '75 ml', 45],
  'brosses-a-dents': ['hygiene', 'Brosse a dents souple', '1 unite', 39],
  'bains-de-bouche': ['hygiene', 'Bain de bouche fraicheur', '500 ml', 69],
  'fils-dentaires': ['hygiene', 'Fil dentaire menthe', '50 m', 35],
  'masques-protection': ['protection', 'Masques de protection respiratoire', 'Boite x20', 59],
  'gels-hydroalcooliques': ['hygiene', 'Gel hydroalcoolique mains', '250 ml', 45],
  lingettes: ['hygiene', 'Lingettes nettoyantes dermatologiques', 'Pack x40', 49],
  antiseptiques: ['health', 'Solution antiseptique cutanee', '125 ml', 55],
  'mousses-a-raser': ['men', 'Mousse a raser anti-irritations', '200 ml', 89],
  'apres-rasage': ['men', 'Baume apres-rasage apaisant', '75 ml', 119],
  rasoirs: ['men', 'Rasoir precision lames confort', 'Pack x4', 129],
  'soins-barbe': ['men', 'Huile de barbe nourrissante', '50 ml', 119],
  'hydratants-visage-homme': ['men', 'Fluide hydratant homme', '50 ml', 149],
  'anti-age-homme': ['men', 'Soin anti-age homme fatigue', '50 ml', 199],
  'nettoyants-visage-homme': ['men', 'Nettoyant visage homme purifiant', '200 ml', 119],
  'contour-yeux-homme': ['men', 'Contour des yeux homme anti-fatigue', '15 ml', 169],
  'shampoings-homme': ['hair', 'Shampooing homme energisant', '400 ml', 135],
  'anti-chute-homme': ['hair', 'Traitement anti-chute homme', '60 ml', 299],
  coiffants: ['men', 'Gel coiffant fixation naturelle', '150 ml', 99],
  antipelliculaire: ['hair', 'Shampooing antipelliculaire traitant', '390 ml', 139],
};

const descriptionByFamily = {
  hair: 'Soin capillaire de parapharmacie formule pour nettoyer, renforcer la fibre et respecter le cuir chevelu sensible.',
  face: 'Soin visage haute tolerance adapte aux routines dermocosmetiques quotidiennes, avec une texture confortable et non grasse.',
  body: 'Soin corps nourrissant concu pour restaurer le confort cutane et aider la peau a rester souple au quotidien.',
  baby: 'Produit bebe et maman pense pour les peaux fragiles, avec une formule douce et un format pratique pour la maison.',
  health: 'Reference de parapharmacie utile au quotidien, selectionnee pour le suivi familial, le confort ou les premiers soins.',
  hygiene: 'Produit d hygiene quotidienne a la formule douce, adapte aux peaux sensibles et aux usages repetes.',
  protection: 'Produit de protection pratique pour les sorties, les routines solaires ou les gestes preventifs du quotidien.',
  men: 'Soin homme pratique pour le rasage, la barbe ou le visage, avec une texture confortable et un fini net.',
};

const slugify = (value) => value
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const getBrandsForSubCategory = (subCategoryIndex) => (
  requestedBrands.filter((_, brandIndex) => brandIndex !== subCategoryIndex % requestedBrands.length).slice(0, 9)
);

const priceForProduct = (basePrice, brandIndex, subCategoryIndex) => (
  basePrice + (brandIndex * 14) + ((subCategoryIndex % 4) * 7)
);

const devMockProducts = menuCategories.flatMap((category) => {
  const subCategories = category.sections.flatMap((section) => (
    section.items.map((item) => ({ ...item, sectionSlug: section.slug }))
  ));

  return subCategories.flatMap((item, subCategoryIndex) => {
    const [family, productType, size, basePrice] = subCategoryProfiles[item.slug] || ['hygiene', item.label, '1 unite', 99];

    return getBrandsForSubCategory(subCategoryIndex).map((brand, brandIndex) => {
      const line = brandLines[brand]?.[family] || brandLines[brand]?.face || 'Soin Expert';
      const price = priceForProduct(basePrice, brandIndex, subCategoryIndex);
      const image = imageByFamilyAndBrand[family]?.[brand] || imageByFamilyAndBrand.face[brand];
      const hasPromo = (brandIndex + subCategoryIndex) % 3 === 0;
      const name = `${brand} ${line} ${productType} ${size}`;

      return {
        id: `dev-${category.slug}-${item.slug}-${String(brandIndex + 1).padStart(3, '0')}`,
        title: name,
        name,
        category: category.slug,
        subCategory: item.slug,
        brand,
        price,
        wholesalePrice: Math.max(0, Math.round(price * 0.78)),
        originalPrice: hasPromo ? price + 25 : null,
        stock: 12 + ((brandIndex + 1) * 5) + (subCategoryIndex % 8),
        description: `${name} est un ${descriptionByFamily[family]} Il correspond au rayon ${category.label} / ${item.label} et convient a une fiche produit de demonstration realiste.`,
        ingredients: 'Formule de demonstration inspiree des catalogues de parapharmacie, agents de confort, glycerine, actifs dermocosmetiques, parfum doux',
        image,
        images: [image],
        rating: Number((4.1 + (((brandIndex + subCategoryIndex) % 8) / 10)).toFixed(1)),
        numReviews: 8 + ((brandIndex + 1) * 7) + (subCategoryIndex % 12),
        isNew: brandIndex === 0 || (brandIndex + subCategoryIndex) % 7 === 0,
        isDemo: true,
        slug: slugify(name),
      };
    });
  });
});

import { hommeSanteHygieneCatalog } from './hommeSanteHygieneGroups.js';

export default [
  ...devMockProducts.filter((product) => !['homme', 'sante', 'hygiene'].includes(product.category)),
  ...hommeSanteHygieneCatalog,
];
