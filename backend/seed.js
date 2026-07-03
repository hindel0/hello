require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const Category = require('./models/Category');
const SubCategory = require('./models/SubCategory');
const Brand = require('./models/Brand');
const { slugify } = require('./services/slugService');

const catalog = [
  {
    name: 'Soins & Beaute',
    slug: 'soins-et-beaute',
    groups: [
      { name: 'Cheveux', subcategories: [
        { name: 'Shampoings', slug: 'shampoings', keywords: 'shampoo,bottle,haircare' },
        { name: 'Apres-shampoings', slug: 'apres-shampoings', keywords: 'conditioner,haircare,bottle' },
        { name: 'Masques', slug: 'masques', keywords: 'hair-mask,cosmetic-jar,haircare' },
        { name: 'Soins anti-chute', slug: 'soins-anti-chute', keywords: 'hair-serum,dropper,haircare' },
        { name: 'Colorations', slug: 'colorations', keywords: 'hair-color,beauty,box' },
      ] },
      { name: 'Visage', subcategories: [
        { name: 'Nettoyants', slug: 'nettoyants', keywords: 'face-cleanser,skincare,bottle' },
        { name: 'Hydratants', slug: 'hydratants', keywords: 'face-cream,skincare,jar' },
        { name: 'Serums', slug: 'serums', keywords: 'serum,dropper,skincare' },
        { name: 'Anti-age', slug: 'anti-age', keywords: 'anti-aging,skincare,cream' },
        { name: 'Protection solaire', slug: 'protection-solaire', keywords: 'sunscreen,skincare,spf' },
      ] },
      { name: 'Corps', subcategories: [
        { name: 'Laits', slug: 'laits', keywords: 'body-lotion,skincare,bottle' },
        { name: 'Huiles', slug: 'huiles', keywords: 'body-oil,cosmetic-oil,bottle' },
        { name: 'Gommages', slug: 'gommages', keywords: 'body-scrub,cosmetic-jar,spa' },
        { name: 'Mains et pieds', slug: 'mains-pieds', keywords: 'hand-cream,foot-cream,skincare' },
        { name: 'Minceur', slug: 'minceur', keywords: 'body-care,slimming,cream' },
      ] },
    ],
  },
  {
    name: 'Bebe & Maman',
    slug: 'bebe-et-maman',
    groups: [
      { name: 'Bebe', subcategories: [
        { name: 'Change bebe', slug: 'change-bebe', keywords: 'baby-diapers,baby-care' },
        { name: 'Toilette bebe', slug: 'toilette-bebe', keywords: 'baby-bath,baby-shampoo' },
        { name: 'Soins peau bebe', slug: 'soins-peau-bebe', keywords: 'baby-lotion,baby-skincare' },
        { name: 'Biberons et tetines', slug: 'biberons-tetines', keywords: 'baby-bottle,pacifier' },
        { name: 'Nutrition bebe', slug: 'nutrition-bebe', keywords: 'baby-food,infant-nutrition' },
      ] },
      { name: 'Maman', subcategories: [
        { name: 'Grossesse', slug: 'grossesse', keywords: 'pregnancy,wellness,vitamins' },
        { name: 'Allaitement', slug: 'allaitement', keywords: 'breastfeeding,mother,baby' },
        { name: 'Soins vergetures', slug: 'soins-vergetures', keywords: 'stretch-mark,body-oil,skincare' },
        { name: 'Complements maman', slug: 'complements-maman', keywords: 'supplements,vitamins,women' },
      ] },
      { name: 'Accessoires', subcategories: [
        { name: 'Securite bebe', slug: 'securite-bebe', keywords: 'baby-monitor,baby-safety' },
        { name: 'Repas bebe', slug: 'repas-bebe', keywords: 'baby-feeding,baby-spoon' },
        { name: 'Sommeil bebe', slug: 'sommeil-bebe', keywords: 'baby-sleep,nursery' },
        { name: 'Hygiene maman', slug: 'hygiene-maman', keywords: 'mother-care,hygiene' },
      ] },
    ],
  },
  {
    name: 'Sante',
    slug: 'sante',
    groups: [
      { name: 'Bien-etre', subcategories: [
        { name: 'Vitamines', slug: 'vitamines', keywords: 'vitamins,supplements,bottle' },
        { name: 'Mineraux', slug: 'mineraux', keywords: 'minerals,supplements,bottle' },
        { name: 'Immunite', slug: 'immunite', keywords: 'immune-support,supplements' },
        { name: 'Sommeil et stress', slug: 'sommeil-stress', keywords: 'sleep,stress,supplements' },
      ] },
      { name: 'Premiers soins', subcategories: [
        { name: 'Pansements', slug: 'pansements', keywords: 'bandage,first-aid' },
        { name: 'Desinfectants', slug: 'desinfectants', keywords: 'antiseptic,first-aid,bottle' },
        { name: 'Douleurs musculaires', slug: 'douleurs-musculaires', keywords: 'muscle-pain,balm,sports-care' },
        { name: 'Thermometres', slug: 'thermometres', keywords: 'thermometer,medical-device' },
      ] },
      { name: 'Materiel medical', subcategories: [
        { name: 'Tensiometres', slug: 'tensiometres', keywords: 'blood-pressure-monitor,medical' },
        { name: 'Glycemie', slug: 'glycemie', keywords: 'glucose-meter,diabetes,medical' },
        { name: 'Orthopedie', slug: 'orthopedie', keywords: 'orthopedic-support,brace' },
        { name: 'Aerosols', slug: 'aerosols', keywords: 'nebulizer,medical-device' },
      ] },
    ],
  },
  {
    name: 'Hygiene',
    slug: 'hygiene',
    groups: [
      { name: 'Hygiene quotidienne', subcategories: [
        { name: 'Gels douche', slug: 'gels-douche', keywords: 'shower-gel,bathroom,bottle' },
        { name: 'Savons', slug: 'savons', keywords: 'soap,skincare,bath' },
        { name: 'Deodorants', slug: 'deodorants', keywords: 'deodorant,personal-care' },
        { name: 'Hygiene intime', slug: 'hygiene-intime', keywords: 'intimate-hygiene,personal-care' },
      ] },
      { name: 'Bucco-dentaire', subcategories: [
        { name: 'Dentifrices', slug: 'dentifrices', keywords: 'toothpaste,dental-care' },
        { name: 'Brosses a dents', slug: 'brosses-a-dents', keywords: 'toothbrush,dental-care' },
        { name: 'Bains de bouche', slug: 'bains-de-bouche', keywords: 'mouthwash,dental-care,bottle' },
        { name: 'Fils dentaires', slug: 'fils-dentaires', keywords: 'dental-floss,dental-care' },
      ] },
      { name: 'Protection', subcategories: [
        { name: 'Masques', slug: 'masques-protection', keywords: 'medical-mask,protection' },
        { name: 'Gels hydroalcooliques', slug: 'gels-hydroalcooliques', keywords: 'hand-sanitizer,bottle' },
        { name: 'Lingettes', slug: 'lingettes', keywords: 'wipes,hygiene,pack' },
        { name: 'Antiseptiques', slug: 'antiseptiques', keywords: 'antiseptic,bottle,medical' },
      ] },
    ],
  },
  {
    name: 'Homme',
    slug: 'homme',
    groups: [
      { name: 'Rasage', subcategories: [
        { name: 'Mousses a raser', slug: 'mousses-a-raser', keywords: 'shaving-foam,men-grooming' },
        { name: 'Apres-rasage', slug: 'apres-rasage', keywords: 'aftershave,men-skincare' },
        { name: 'Rasoirs', slug: 'rasoirs', keywords: 'razor,men-grooming' },
        { name: 'Soins barbe', slug: 'soins-barbe', keywords: 'beard-oil,beard-care' },
      ] },
      { name: 'Soins homme', subcategories: [
        { name: 'Hydratants visage homme', slug: 'hydratants-visage-homme', keywords: 'men-face-cream,skincare' },
        { name: 'Anti-age homme', slug: 'anti-age-homme', keywords: 'men-anti-aging,skincare' },
        { name: 'Nettoyants visage homme', slug: 'nettoyants-visage-homme', keywords: 'men-face-wash,skincare' },
        { name: 'Contour des yeux homme', slug: 'contour-yeux-homme', keywords: 'eye-cream,men-skincare' },
      ] },
      { name: 'Cheveux homme', subcategories: [
        { name: 'Shampoings homme', slug: 'shampoings-homme', keywords: 'men-shampoo,haircare' },
        { name: 'Anti-chute homme', slug: 'anti-chute-homme', keywords: 'hair-loss,men,haircare' },
        { name: 'Coiffants', slug: 'coiffants', keywords: 'hair-wax,men-styling' },
        { name: 'Antipelliculaire', slug: 'antipelliculaire', keywords: 'anti-dandruff-shampoo,haircare' },
      ] },
    ],
  },
];

const seedAdmin = {
  name: 'Admin ParaPharmacie',
  email: 'admin@parapharmacie.ma',
  password: 'Admin123!',
  role: 'admin',
};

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
  'La Roche-Posay': { hair: 'Kerium', face: 'Toleriane', body: 'Lipikar', baby: 'Lipikar Baby', health: 'Cicaplast', hygiene: 'Lipikar', protection: 'Anthelios', men: 'Toleriane Homme' },
  CeraVe: { hair: 'Hydrating Care', face: 'Hydrating', body: 'Moisturising', baby: 'Baby Moisturising', health: 'Healing Care', hygiene: 'Hydrating Cleanser', protection: 'Healing Care', men: 'Facial Moisturising' },
  Eucerin: { hair: 'DermoCapillaire', face: 'DermatoCLEAN', body: 'pH5', baby: 'Aquaphor Baby', health: 'Aquaphor', hygiene: 'pH5', protection: 'Aquaphor', men: 'Hyaluron-Filler Homme' },
  'The Ordinary': { hair: 'Natural Moisturizing Factors', face: 'Niacinamide', body: 'Natural Moisturizing Factors', baby: 'Squalane', health: 'Barrier Support', hygiene: 'Glycolipid Cleanser', protection: 'Squalane Cleanser', men: 'Multi-Peptide' },
  Neutrogena: { hair: 'T/Gel', face: 'Hydro Boost', body: 'Norwegian Formula', baby: 'Pure & Free Baby', health: 'Norwegian Formula', hygiene: 'Deep Clean', protection: 'Hydro Boost', men: 'Men Hydro Boost' },
  'Le Petit Marseillais': { hair: 'Nutrition', face: 'Fraicheur de Provence', body: 'Extra Doux', baby: 'Douceur Bebe', health: 'Soin Douceur', hygiene: 'Extra Doux', protection: 'Douceur', men: 'Homme Cedre' },
  Mixa: { hair: 'Nutrition Sensible', face: 'Anti-Secheresse', body: 'Intensif Peaux Seches', baby: 'Bebe', health: 'Cica-Reparation', hygiene: 'Surgras', protection: 'Cica', men: 'Soin Peaux Sensibles' },
  Avene: { hair: 'Gentle Care', face: 'Cleanance', body: 'XeraCalm A.D', baby: 'Pediatril', health: 'Cicalfate+', hygiene: 'XeraCalm', protection: 'Cicalfate', men: 'Men' },
  'Yves Rocher': { hair: 'Soin Vegetal Capillaire', face: 'Pure Menthe', body: 'Bain de Nature', baby: 'Pure Calendula', health: 'Botanical Care', hygiene: 'Bain de Nature', protection: 'Monoi', men: 'Homme Sensitive' },
  Bioderma: { hair: 'Node', face: 'Sensibio', body: 'Atoderm', baby: 'ABCDerm', health: 'Cicabio', hygiene: 'Atoderm', protection: 'Photoderm', men: 'Sebium Homme' },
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
};

const imageFallbackByFamily = {
  baby: imageByFamilyAndBrand.body,
  health: imageByFamilyAndBrand.body,
  hygiene: imageByFamilyAndBrand.body,
  protection: imageByFamilyAndBrand.face,
  men: imageByFamilyAndBrand.face,
};

const productProfiles = {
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

const unsplashUrl = (keywords) => `https://source.unsplash.com/600x600/?${encodeURIComponent(keywords)}`;

const getBrandsForSubCategory = (subCategoryIndex) => (
  requestedBrands.filter((_, brandIndex) => brandIndex !== subCategoryIndex % requestedBrands.length).slice(0, 9)
);

const priceForProduct = (basePrice, brandIndex, subCategoryIndex) => (
  basePrice + (brandIndex * 14) + ((subCategoryIndex % 4) * 7)
);

const buildProducts = (category, subCategory, categoryDoc, subCategoryDoc, brandDocs, subCategoryIndex) => {
  const [family, productType, size, basePrice] = productProfiles[subCategory.slug] || ['hygiene', subCategory.name, '1 unite', 99];
  const imageMap = imageByFamilyAndBrand[family] || imageFallbackByFamily[family] || imageByFamilyAndBrand.face;

  return getBrandsForSubCategory(subCategoryIndex).map((brandName, brandIndex) => {
    const brand = brandDocs.find((brandDoc) => brandDoc.name === brandName);
    const line = brandLines[brandName]?.[family] || brandLines[brandName]?.face || 'Soin Expert';
    const name = `${brandName} ${line} ${productType} ${size}`;
    const price = priceForProduct(basePrice, brandIndex, subCategoryIndex);
    const image = imageMap[brandName] || imageByFamilyAndBrand.face[brandName];
    const hasPromo = (brandIndex + subCategoryIndex) % 3 === 0;

    return {
      name,
      description: `${name} est un ${descriptionByFamily[family]} Il correspond au rayon ${category.name} / ${subCategory.name} et convient a une fiche produit de demonstration realiste.`,
      ingredients: 'Formule inspiree des catalogues de parapharmacie, agents de confort, glycerine, actifs dermocosmetiques, parfum doux selon produit.',
      price,
      originalPrice: hasPromo ? price + 25 : null,
      category: category.name,
      categories: [categoryDoc._id],
      subCategories: [subCategoryDoc._id],
      brand: brand?._id || null,
      image,
      images: [image],
      stock: 12 + ((brandIndex + 1) * 5) + (subCategoryIndex % 8),
      rating: Number((4.1 + (((brandIndex + subCategoryIndex) % 8) / 10)).toFixed(1)),
      numReviews: 8 + ((brandIndex + 1) * 7) + (subCategoryIndex % 12),
      tags: [category.slug, subCategory.slug, slugify(subCategory.name), slugify(brandName)],
      isFeatured: brandIndex === 0,
      isNew: brandIndex === 0 || (brandIndex + subCategoryIndex) % 7 === 0,
      isActive: true,
    };
  });
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to MongoDB');

    await Promise.all([
      Product.deleteMany({}),
      Category.deleteMany({}),
      SubCategory.deleteMany({}),
      Brand.deleteMany({}),
    ]);
    console.log('Catalog collections cleared');

    const brandDocs = await Brand.insertMany(
      requestedBrands.map((name) => ({
        name,
        slug: slugify(name),
        description: `${name} - marque de parapharmacie et soins.`,
        status: true,
      }))
    );

    let productCount = 0;
    let subCategoryCount = 0;
    let globalSubCategoryIndex = 0;

    for (const category of catalog) {
      const categoryDoc = await Category.create({
        name: category.name,
        slug: category.slug,
        image: unsplashUrl(`${category.slug},parapharmacy`),
        status: true,
      });

      for (const group of category.groups) {
        for (const subCategory of group.subcategories) {
          const subCategoryDoc = await SubCategory.create({
            name: subCategory.name,
            slug: subCategory.slug,
            category: categoryDoc._id,
            image: unsplashUrl(subCategory.keywords),
            status: true,
          });
          subCategoryCount++;

          const products = buildProducts(category, subCategory, categoryDoc, subCategoryDoc, brandDocs, globalSubCategoryIndex);
          await Product.insertMany(products);
          productCount += products.length;
          globalSubCategoryIndex++;
        }
      }
    }

    const existingAdmin = await User.findOne({ email: seedAdmin.email });
    if (!existingAdmin) {
      await User.create(seedAdmin);
      console.log(`Admin user created: ${seedAdmin.email} / ${seedAdmin.password}`);
    } else {
      console.log('Admin already exists, skipping');
    }

    console.log(`Seeded ${catalog.length} categories`);
    console.log(`Seeded ${subCategoryCount} subcategories`);
    console.log(`Seeded ${productCount} products`);
    console.log('Database seeded successfully');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();
