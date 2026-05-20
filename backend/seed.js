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
    name: 'Soins & Beauté',
    slug: 'soins-et-beaute',
    groups: [
      {
        name: 'Cheveux',
        subcategories: [
          { name: 'Shampoings', slug: 'shampoings', keywords: 'shampoo,bottle,haircare', priceBase: 89, products: ['Shampoing Douceur Quotidien', 'Shampoing Réparateur Kératine', 'Shampoing Purifiant Menthe'] },
          { name: 'Après-shampoings', slug: 'apres-shampoings', keywords: 'conditioner,haircare,bottle', priceBase: 92, products: ['Après-shampoing Nutrition Intense', 'Baume Démêlant Brillance', 'Après-shampoing Réparateur Argan'] },
          { name: 'Masques', slug: 'masques', keywords: 'hair-mask,cosmetic-jar,haircare', priceBase: 135, products: ['Masque Capillaire Nutrition', 'Masque Réparateur Karité', 'Masque Éclat Cheveux Colorés'] },
          { name: 'Soins anti-chute', slug: 'soins-anti-chute', keywords: 'hair-serum,dropper,haircare', priceBase: 169, products: ['Sérum Anti-Chute Fortifiant', 'Ampoules Densité Cheveux', 'Lotion Racines Fortes'] },
          { name: 'Colorations', slug: 'colorations', keywords: 'hair-color,beauty,box', priceBase: 115, products: ['Coloration Châtain Naturel', 'Coloration Blond Doré', 'Soin Repigmentant Brun'] },
        ],
      },
      {
        name: 'Visage',
        subcategories: [
          { name: 'Nettoyants', slug: 'nettoyants', keywords: 'face-cleanser,skincare,bottle', priceBase: 79, products: ['Gel Nettoyant Peaux Sensibles', 'Mousse Nettoyante Douce', 'Eau Micellaire Apaisante'] },
          { name: 'Hydratants', slug: 'hydratants', keywords: 'face-cream,skincare,jar', priceBase: 119, products: ['Crème Hydratante 24H', 'Gel-Crème Hydratant Léger', 'Crème Riche Peaux Sèches'] },
          { name: 'Sérums', slug: 'serums', keywords: 'serum,dropper,skincare', priceBase: 179, products: ['Sérum Acide Hyaluronique', 'Sérum Vitamine C Éclat', 'Sérum Niacinamide Pureté'] },
          { name: 'Anti-âge', slug: 'anti-age', keywords: 'anti-aging,skincare,cream', priceBase: 199, products: ['Soin Anti-Âge Fermeté', 'Crème Lift Nuit', 'Contour Yeux Anti-Rides'] },
          { name: 'Protection solaire', slug: 'protection-solaire', keywords: 'sunscreen,skincare,spf', priceBase: 129, products: ['Fluide Solaire SPF50+', 'Crème Solaire Invisible SPF50', 'Stick Solaire Zones Sensibles'] },
        ],
      },
      {
        name: 'Corps',
        subcategories: [
          { name: 'Laits', slug: 'laits', keywords: 'body-lotion,skincare,bottle', priceBase: 99, products: ['Lait Corps Hydratant', 'Lait Réparateur Peaux Sèches', 'Lait Corps Amande Douce'] },
          { name: 'Huiles', slug: 'huiles', keywords: 'body-oil,cosmetic-oil,bottle', priceBase: 149, products: ['Huile Corps Satinée', 'Huile Sèche Multi-Usage', 'Huile Nourrissante Argan'] },
          { name: 'Gommages', slug: 'gommages', keywords: 'body-scrub,cosmetic-jar,spa', priceBase: 109, products: ['Gommage Corps Sucre Brun', 'Exfoliant Doux Peaux Sensibles', 'Gommage Tonifiant Agrumes'] },
          { name: 'Mains et pieds', slug: 'mains-pieds', keywords: 'hand-cream,foot-cream,skincare', priceBase: 69, products: ['Crème Mains Réparatrice', 'Baume Pieds Secs', 'Soin Ongles et Cuticules'] },
          { name: 'Minceur', slug: 'minceur', keywords: 'body-care,slimming,cream', priceBase: 189, products: ['Gel Minceur Cryo-Actif', 'Crème Fermeté Corps', 'Soin Drainant Silhouette'] },
        ],
      },
    ],
  },
  {
    name: 'Bébé & Maman',
    slug: 'bebe-et-maman',
    groups: [
      {
        name: 'Bébé',
        subcategories: [
          { name: 'Change bébé', slug: 'change-bebe', keywords: 'baby-diapers,baby-care', priceBase: 95, products: ['Couches Bébé Douceur Taille 3', 'Liniment Change Bébé', 'Crème Change Protectrice'] },
          { name: 'Toilette bébé', slug: 'toilette-bebe', keywords: 'baby-bath,baby-shampoo', priceBase: 75, products: ['Gel Lavant Bébé Sans Savon', 'Shampoing Bébé Douceur', 'Eau Nettoyante Bébé'] },
          { name: 'Soins peau bébé', slug: 'soins-peau-bebe', keywords: 'baby-lotion,baby-skincare', priceBase: 89, products: ['Lait Hydratant Bébé', 'Crème Visage Bébé', 'Baume Relipidant Bébé'] },
          { name: 'Biberons et tétines', slug: 'biberons-tetines', keywords: 'baby-bottle,pacifier', priceBase: 65, products: ['Biberon Anti-Colique 260ml', 'Lot Tétines Débit Moyen', 'Sucette Physiologique Nuit'] },
          { name: 'Nutrition bébé', slug: 'nutrition-bebe', keywords: 'baby-food,infant-nutrition', priceBase: 115, products: ['Céréales Bébé Multi-Céréales', 'Lait Croissance 3ème Âge', 'Compotes Bébé Bio'] },
        ],
      },
      {
        name: 'Maman',
        subcategories: [
          { name: 'Grossesse', slug: 'grossesse', keywords: 'pregnancy,wellness,vitamins', priceBase: 139, products: ['Complément Grossesse Oméga 3', 'Huile Massage Grossesse', 'Ceinture Confort Maternité'] },
          { name: 'Allaitement', slug: 'allaitement', keywords: 'breastfeeding,mother,baby', priceBase: 119, products: ['Tisane Allaitement Bio', 'Coussinets Allaitement', 'Crème Mamelons Apaisante'] },
          { name: 'Soins vergetures', slug: 'soins-vergetures', keywords: 'stretch-mark,body-oil,skincare', priceBase: 159, products: ['Huile Vergetures Prévention', 'Crème Vergetures Fermeté', 'Sérum Corps Élasticité'] },
          { name: 'Compléments maman', slug: 'complements-maman', keywords: 'supplements,vitamins,women', priceBase: 149, products: ['Multivitamines Jeune Maman', 'Fer et Folates Maman', 'Magnésium Maternité'] },
        ],
      },
      {
        name: 'Accessoires',
        subcategories: [
          { name: 'Sécurité bébé', slug: 'securite-bebe', keywords: 'baby-monitor,baby-safety', priceBase: 189, products: ['Thermomètre Bain Bébé', 'Mouche-Bébé Doux', 'Veilleuse Nomade Bébé'] },
          { name: 'Repas bébé', slug: 'repas-bebe', keywords: 'baby-feeding,baby-spoon', priceBase: 79, products: ['Cuillères Silicone Bébé', 'Bol Ventouse Bébé', 'Tasse Apprentissage'] },
          { name: 'Sommeil bébé', slug: 'sommeil-bebe', keywords: 'baby-sleep,nursery', priceBase: 129, products: ['Brume Sommeil Bébé', 'Doudou Apaisant', 'Gigoteuse Légère'] },
          { name: 'Hygiène maman', slug: 'hygiene-maman', keywords: 'mother-care,hygiene', priceBase: 99, products: ['Gel Intime Post-Partum', 'Serviettes Maternité', 'Spray Apaisant Maman'] },
        ],
      },
    ],
  },
  {
    name: 'Santé',
    slug: 'sante',
    groups: [
      {
        name: 'Bien-être',
        subcategories: [
          { name: 'Vitamines', slug: 'vitamines', keywords: 'vitamins,supplements,bottle', priceBase: 119, products: ['Vitamine C 1000mg', 'Complexe Multivitamines', 'Vitamine D3 Forte'] },
          { name: 'Minéraux', slug: 'mineraux', keywords: 'minerals,supplements,bottle', priceBase: 99, products: ['Magnésium B6', 'Zinc Immunité', 'Calcium Vitamine D'] },
          { name: 'Immunité', slug: 'immunite', keywords: 'immune-support,supplements', priceBase: 135, products: ['Echinacée Défenses Naturelles', 'Propolis Gorge', 'Complexe Immunité Hiver'] },
          { name: 'Sommeil et stress', slug: 'sommeil-stress', keywords: 'sleep,stress,supplements', priceBase: 129, products: ['Mélatonine Nuit Paisible', 'Magnésium Relax', 'Tisane Sommeil Bio'] },
        ],
      },
      {
        name: 'Premiers soins',
        subcategories: [
          { name: 'Pansements', slug: 'pansements', keywords: 'bandage,first-aid', priceBase: 45, products: ['Pansements Waterproof', 'Pansements Peaux Sensibles', 'Compresses Stériles'] },
          { name: 'Désinfectants', slug: 'desinfectants', keywords: 'antiseptic,first-aid,bottle', priceBase: 55, products: ['Spray Désinfectant Doux', 'Solution Antiseptique', 'Lingettes Désinfectantes'] },
          { name: 'Douleurs musculaires', slug: 'douleurs-musculaires', keywords: 'muscle-pain,balm,sports-care', priceBase: 89, products: ['Gel Musculaire Chauffant', 'Baume Arnica Sport', 'Patchs Décontractants'] },
          { name: 'Thermomètres', slug: 'thermometres', keywords: 'thermometer,medical-device', priceBase: 129, products: ['Thermomètre Digital', 'Thermomètre Frontal', 'Thermomètre Auriculaire'] },
        ],
      },
      {
        name: 'Matériel médical',
        subcategories: [
          { name: 'Tensiomètres', slug: 'tensiometres', keywords: 'blood-pressure-monitor,medical', priceBase: 349, products: ['Tensiomètre Bras Automatique', 'Tensiomètre Poignet Compact', 'Tensiomètre Connecté'] },
          { name: 'Glycémie', slug: 'glycemie', keywords: 'glucose-meter,diabetes,medical', priceBase: 239, products: ['Lecteur Glycémie Kit', 'Bandelettes Glycémie', 'Lancettes Stériles'] },
          { name: 'Orthopédie', slug: 'orthopedie', keywords: 'orthopedic-support,brace', priceBase: 149, products: ['Genouillère Maintien', 'Ceinture Lombaire', 'Attelle Poignet'] },
          { name: 'Aérosols', slug: 'aerosols', keywords: 'nebulizer,medical-device', priceBase: 329, products: ['Nébuliseur Compact', 'Masque Aérosol Enfant', 'Kit Aérosol Familial'] },
        ],
      },
    ],
  },
  {
    name: 'Hygiène',
    slug: 'hygiene',
    groups: [
      {
        name: 'Hygiène quotidienne',
        subcategories: [
          { name: 'Gels douche', slug: 'gels-douche', keywords: 'shower-gel,bathroom,bottle', priceBase: 59, products: ['Gel Douche Surgras', 'Gel Douche Fleur de Coton', 'Gel Douche Peaux Sensibles'] },
          { name: 'Savons', slug: 'savons', keywords: 'soap,skincare,bath', priceBase: 35, products: ['Savon Dermatologique', 'Savon Surgras Amande', 'Pain Nettoyant Sans Savon'] },
          { name: 'Déodorants', slug: 'deodorants', keywords: 'deodorant,personal-care', priceBase: 49, products: ['Déodorant 48H Peaux Sensibles', 'Déodorant Roll-On Fraîcheur', 'Déodorant Spray Sans Alcool'] },
          { name: 'Hygiène intime', slug: 'hygiene-intime', keywords: 'intimate-hygiene,personal-care', priceBase: 69, products: ['Gel Intime Douceur', 'Lingettes Intimes Apaisantes', 'Soin Lavant Intime pH Neutre'] },
        ],
      },
      {
        name: 'Bucco-dentaire',
        subcategories: [
          { name: 'Dentifrices', slug: 'dentifrices', keywords: 'toothpaste,dental-care', priceBase: 39, products: ['Dentifrice Blancheur Douce', 'Dentifrice Gencives Sensibles', 'Dentifrice Fluor Protection'] },
          { name: 'Brosses à dents', slug: 'brosses-a-dents', keywords: 'toothbrush,dental-care', priceBase: 45, products: ['Brosse à Dents Souple', 'Brosse à Dents Électrique', 'Brosse Interdentaire'] },
          { name: 'Bains de bouche', slug: 'bains-de-bouche', keywords: 'mouthwash,dental-care,bottle', priceBase: 55, products: ['Bain de Bouche Fraîcheur', 'Bain de Bouche Gencives', 'Bain de Bouche Sans Alcool'] },
          { name: 'Fils dentaires', slug: 'fils-dentaires', keywords: 'dental-floss,dental-care', priceBase: 35, products: ['Fil Dentaire Ciré', 'Ruban Dentaire Doux', 'Bâtonnets Interdentaires'] },
        ],
      },
      {
        name: 'Protection',
        subcategories: [
          { name: 'Masques', slug: 'masques-protection', keywords: 'medical-mask,protection', priceBase: 49, products: ['Masques Chirurgicaux x50', 'Masques FFP2 x10', 'Masques Enfant Colorés'] },
          { name: 'Gels hydroalcooliques', slug: 'gels-hydroalcooliques', keywords: 'hand-sanitizer,bottle', priceBase: 39, products: ['Gel Hydroalcoolique 100ml', 'Gel Mains Aloe Vera', 'Spray Désinfectant Mains'] },
          { name: 'Lingettes', slug: 'lingettes', keywords: 'wipes,hygiene,pack', priceBase: 29, products: ['Lingettes Désinfectantes Surface', 'Lingettes Mains Fraîches', 'Lingettes Multi-Usages'] },
          { name: 'Antiseptiques', slug: 'antiseptiques', keywords: 'antiseptic,bottle,medical', priceBase: 59, products: ['Solution Antiseptique 250ml', 'Spray Antiseptique Familial', 'Compresses Antiseptiques'] },
        ],
      },
    ],
  },
  {
    name: 'Homme',
    slug: 'homme',
    groups: [
      {
        name: 'Rasage',
        subcategories: [
          { name: 'Mousses à raser', slug: 'mousses-a-raser', keywords: 'shaving-foam,men-grooming', priceBase: 59, products: ['Mousse à Raser Peaux Sensibles', 'Gel Rasage Fraîcheur', 'Crème de Rasage Protectrice'] },
          { name: 'Après-rasage', slug: 'apres-rasage', keywords: 'aftershave,men-skincare', priceBase: 89, products: ['Baume Après-Rasage Apaisant', 'Lotion Après-Rasage Fraîcheur', 'Soin Réparateur Rasage'] },
          { name: 'Rasoirs', slug: 'rasoirs', keywords: 'razor,men-grooming', priceBase: 99, products: ['Rasoir 5 Lames Précision', 'Recharges Rasoir x4', 'Rasoir Sécurité Métal'] },
          { name: 'Soins barbe', slug: 'soins-barbe', keywords: 'beard-oil,beard-care', priceBase: 119, products: ['Huile Barbe Nourrissante', 'Baume Barbe Disciplinant', 'Shampoing Barbe Doux'] },
        ],
      },
      {
        name: 'Soins homme',
        subcategories: [
          { name: 'Hydratants visage homme', slug: 'hydratants-visage-homme', keywords: 'men-face-cream,skincare', priceBase: 119, products: ['Hydratant Visage Homme 24H', 'Gel Matifiant Homme', 'Crème Réparatrice Homme'] },
          { name: 'Anti-âge homme', slug: 'anti-age-homme', keywords: 'men-anti-aging,skincare', priceBase: 169, products: ['Soin Anti-Âge Homme', 'Crème Fermeté Homme', 'Sérum Rides Homme'] },
          { name: 'Nettoyants visage homme', slug: 'nettoyants-visage-homme', keywords: 'men-face-wash,skincare', priceBase: 79, products: ['Gel Nettoyant Homme', 'Mousse Nettoyante Homme', 'Nettoyant Charbon Homme'] },
          { name: 'Contour des yeux homme', slug: 'contour-yeux-homme', keywords: 'eye-cream,men-skincare', priceBase: 139, products: ['Roll-On Yeux Anti-Fatigue', 'Contour Yeux Homme', 'Soin Poches et Cernes'] },
        ],
      },
      {
        name: 'Cheveux homme',
        subcategories: [
          { name: 'Shampoings homme', slug: 'shampoings-homme', keywords: 'men-shampoo,haircare', priceBase: 75, products: ['Shampoing Homme Énergisant', 'Shampoing 2-en-1 Homme', 'Shampoing Doux Usage Fréquent'] },
          { name: 'Anti-chute homme', slug: 'anti-chute-homme', keywords: 'hair-loss,men,haircare', priceBase: 169, products: ['Lotion Anti-Chute Homme', 'Complément Cheveux Homme', 'Sérum Densité Homme'] },
          { name: 'Coiffants', slug: 'coiffants', keywords: 'hair-wax,men-styling', priceBase: 69, products: ['Cire Coiffante Mate', 'Gel Fixation Forte', 'Pâte Modelante Naturelle'] },
          { name: 'Antipelliculaire', slug: 'antipelliculaire', keywords: 'anti-dandruff-shampoo,haircare', priceBase: 89, products: ['Shampoing Antipelliculaire', 'Lotion Cuir Chevelu', 'Shampoing Apaisant Pellicules'] },
        ],
      },
    ],
  },
];

const seedAdmin = {
  name: 'Admin ParaPharmacie',
  email: 'admin@parapharmacie.ma',
  password: 'Admin123!',
  role: 'admin',
};

const brands = [
  'GoldPharma', 'Bioderma', 'La Roche-Posay', 'Avène', 'Mustela', 'Uriage',
  'Ducray', 'Nuxe', 'SVR', 'Vichy', 'Noreva', 'Gilbert',
];

const unsplashUrl = (keywords) =>
  `https://source.unsplash.com/600x600/?${encodeURIComponent(keywords)}`;

const productDescription = (productName, subCategoryName, categoryName) =>
  `${productName} est un produit de parapharmacie pour ${subCategoryName.toLowerCase()}, sélectionné dans la catégorie ${categoryName}. Sa formule est pensée pour un usage quotidien, avec une texture agréable et un résultat fiable.`;

const buildProducts = (category, subCategory, categoryDoc, subCategoryDoc, brandDocs) =>
  subCategory.products.map((productName, index) => {
    const price = subCategory.priceBase + index * 18;
    const brand = brandDocs[(index + subCategory.slug.length) % brandDocs.length];

    return {
      name: productName,
      description: productDescription(productName, subCategory.name, category.name),
      ingredients: 'Formule dermatologique, agents hydratants, actifs ciblés, parfum doux selon produit.',
      price,
      originalPrice: index === 1 ? price + 25 : null,
      category: category.name,
      categories: [categoryDoc._id],
      subCategories: [subCategoryDoc._id],
      brand: brand._id,
      image: `${unsplashUrl(subCategory.keywords)}&sig=${slugify(productName)}`,
      images: [
        `${unsplashUrl(`${subCategory.keywords},product`)}&sig=${slugify(productName)}-1`,
        `${unsplashUrl(`${subCategory.keywords},cosmetic`)}&sig=${slugify(productName)}-2`,
      ],
      stock: 24 + index * 17,
      rating: Number((4.3 + index * 0.2).toFixed(1)),
      numReviews: 18 + index * 21,
      tags: [category.slug, subCategory.slug, slugify(subCategory.name)],
      isFeatured: index === 0,
      isNew: index === 2,
      isActive: true,
    };
  });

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
      brands.map((name) => ({
        name,
        slug: slugify(name),
        description: `${name} - marque de parapharmacie et soins.`,
        status: true,
      }))
    );

    let productCount = 0;
    let subCategoryCount = 0;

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

          const products = buildProducts(category, subCategory, categoryDoc, subCategoryDoc, brandDocs);
          await Product.insertMany(products);
          productCount += products.length;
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
