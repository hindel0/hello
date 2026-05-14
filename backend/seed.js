require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');

const products = [
  {
    name: 'Doliprane 1000mg', brand: 'Sanofi', category: 'Médicaments',
    description: 'Antalgique et antipyrétique à base de paracétamol 1000mg. Soulage les douleurs légères à modérées et fait baisser la fièvre.',
    ingredients: 'Paracétamol 1000mg, Amidon de maïs, Acide stéarique, Povidone, Silice colloïdale.',
    price: 45, originalPrice: 55, stock: 120, rating: 4.8, numReviews: 320,
    image: '', isFeatured: true, isNew: false,
    tags: ['paracétamol', 'douleur', 'fièvre'],
  },
  {
    name: 'Bioderma Sensibio H2O 250ml', brand: 'Bioderma', category: 'Parapharmacie',
    description: 'Eau micellaire douce pour peaux sensibles. Nettoie, démaquille et apaise sans rinçage.',
    ingredients: 'Aqua, PEG-6 Caprylic/Capric Glycerides, Fructooligosaccharides, Mannitol, Xylitol, Rhamnose.',
    price: 89, stock: 80, rating: 4.9, numReviews: 156,
    image: '', isFeatured: true, isNew: true,
    tags: ['démaquillant', 'peau sensible', 'micellaire'],
  },
  {
    name: 'Nuxe Huile Prodigieuse 100ml', brand: 'Nuxe', category: 'Soins & Beauté',
    description: "L'huile sèche multi-usages légendaire de Nuxe. Visage, corps et cheveux. Illumine et nourrit la peau.",
    ingredients: 'Macadamia Ternifolia Seed Oil, Rosa Canina Fruit Oil, Camellia Japonica Seed Oil.',
    price: 199, originalPrice: 240, stock: 45, rating: 4.7, numReviews: 89,
    image: '', isFeatured: true, isNew: false,
    tags: ['huile', 'corps', 'visage', 'cheveux'],
  },
  {
    name: 'Avène Eau Thermale 300ml', brand: 'Avène', category: 'Parapharmacie',
    description: 'Eau thermale apaisante et anti-irritante. Convient à toutes les peaux, même les plus sensibles.',
    ingredients: 'Aqua, Silica.',
    price: 75, stock: 0, rating: 4.6, numReviews: 201,
    image: '', isFeatured: false, isNew: false,
    tags: ['eau thermale', 'apaisante', 'peau sensible'],
  },
  {
    name: 'Vitamine C 1000mg', brand: 'Bion 3', category: 'Vitamines & Compléments',
    description: 'Vitamine C haute dose pour booster le système immunitaire et lutter contre la fatigue. 30 comprimés effervescents.',
    ingredients: 'Acide Ascorbique 1000mg, Acide Citrique, Bicarbonate de Sodium, Sorbitol.',
    price: 120, originalPrice: 145, stock: 200, rating: 4.5, numReviews: 64,
    image: '', isFeatured: false, isNew: true,
    tags: ['vitamine c', 'immunité', 'fatigue'],
  },
  {
    name: 'Mustela Bébé Crème Nourrissante', brand: 'Mustela', category: 'Bébé & Maman',
    description: 'Crème nourrissante pour bébé, formule douce enrichie en Avocado Perséose® pour hydrater la peau fragile.',
    ingredients: 'Aqua, Glycerin, Avocado Perséose, Sunflower Seed Oil, Tocopherol.',
    price: 95, stock: 60, rating: 4.9, numReviews: 178,
    image: '', isFeatured: true, isNew: false,
    tags: ['bébé', 'crème', 'hydratation'],
  },
  {
    name: 'La Roche-Posay Cicaplast Baume B5', brand: 'La Roche-Posay', category: 'Soins & Beauté',
    description: 'Baume réparateur multi-usage pour peaux irritées et abîmées. Formule Pro-Recovery® enrichie en Panthenol B5.',
    ingredients: 'Aqua, Glycerin, Panthenol, Madecassoside, Zinc.',
    price: 135, originalPrice: 160, stock: 35, rating: 4.7, numReviews: 95,
    image: '', isFeatured: false, isNew: false,
    tags: ['réparateur', 'cicatrisant', 'peaux sensibles'],
  },
  {
    name: 'Omega 3 Forte 1000mg', brand: 'Santépure', category: 'Vitamines & Compléments',
    description: 'Complément alimentaire en oméga-3 à haute concentration. 90 capsules pour 3 mois de cure.',
    ingredients: 'Huile de Poisson (Oméga-3), EPA 330mg, DHA 220mg, Tocopherol.',
    price: 160, stock: 90, rating: 4.4, numReviews: 43,
    image: '', isFeatured: false, isNew: true,
    tags: ['omega 3', 'cardio', 'cerveau'],
  },
  {
    name: 'Bepanthen Crème 100g', brand: 'Bayer', category: 'Soins & Beauté',
    description: 'Crème réparatrice à la provitamine B5. Aide à régénérer les peaux sèches, irritées et abîmées.',
    ingredients: 'Dexpanthenol (Provitamine B5) 5%, Aqua, Petrolatum, Glycerin.',
    price: 55, originalPrice: 70, stock: 150, rating: 4.8, numReviews: 214,
    image: '', isFeatured: true, isNew: false,
    tags: ['bepanthen', 'réparateur', 'provitamine b5'],
  },
  {
    name: 'Magnésium B6 Forte', brand: 'Sanofi', category: 'Vitamines & Compléments',
    description: 'Complément alimentaire associant magnésium et vitamine B6 pour réduire la fatigue et le stress.',
    ingredients: 'Oxyde de Magnésium, Lactate de Magnésium, Vitamine B6 (Pyridoxine).',
    price: 85, stock: 180, rating: 4.3, numReviews: 78,
    image: '', isFeatured: false, isNew: false,
    tags: ['magnésium', 'fatigue', 'stress'],
  },
  {
    name: 'Cetaphil Lotion Hydratante 250ml', brand: 'Cetaphil', category: 'Soins & Beauté',
    description: 'Lotion hydratante légère pour peaux sèches à normales. Non comédogène, sans parfum.',
    ingredients: 'Aqua, Glycerin, Hydrogenated Polyisobutene, Cetyl Alcohol, Niacinamide.',
    price: 145, stock: 55, rating: 4.7, numReviews: 132,
    image: '', isFeatured: false, isNew: true,
    tags: ['hydratation', 'peau sèche', 'sans parfum'],
  },
  {
    name: 'Physiomer Spray Nasal 135ml', brand: 'Omega Pharma', category: 'Médicaments',
    description: "Spray nasal à base d'eau de mer isotonique. Nettoie et dégage les voies nasales encongées.",
    ingredients: "Eau de Mer Isotonique (9g/L de NaCl), Extrait d'Algue Marine.",
    price: 65, stock: 200, rating: 4.5, numReviews: 287,
    image: '', isFeatured: false, isNew: false,
    tags: ['nez', 'spray nasal', 'eau de mer'],
  },
  {
    name: 'Biafine Émulsion 186g', brand: 'Johnson & Johnson', category: 'Soins & Beauté',
    description: 'Émulsion réparatrice cutanée recommandée pour les brûlures légères du 1er degré et les coups de soleil.',
    ingredients: 'Aqua, Liquid Paraffin, Stearic Acid, Propylene Glycol, Triethanolamine.',
    price: 78, stock: 75, rating: 4.6, numReviews: 189,
    image: '', isFeatured: false, isNew: false,
    tags: ['brûlure', 'soleil', 'réparateur'],
  },
  {
    name: 'Gaviscon Menthe 24 Sachets', brand: 'Reckitt', category: 'Médicaments',
    description: 'Traitement des brûlures et remontées acides. Forme une barrière physique contre les remontées gastriques.',
    ingredients: 'Alginate de Sodium, Bicarbonate de Sodium, Carbonate de Calcium.',
    price: 95, stock: 100, rating: 4.4, numReviews: 97,
    image: '', isFeatured: false, isNew: false,
    tags: ['acidité', 'reflux', 'brûlures'],
  },
  {
    name: 'Ducray Anaphase+ Shampooing', brand: 'Ducray', category: 'Hygiène & Santé',
    description: 'Shampooing complément anti-chute pour cheveux affaiblis. Fortifie et revitalise les cheveux.',
    ingredients: 'Aqua, Sodium Laureth Sulfate, Coco-Betaine, Arginine, Biotin.',
    price: 130, stock: 40, rating: 4.5, numReviews: 65,
    image: '', isFeatured: false, isNew: true,
    tags: ['cheveux', 'anti-chute', 'shampooing'],
  },
  {
    name: 'Bepanthol Derma Sérum', brand: 'Bayer', category: 'Soins & Beauté',
    description: 'Sérum réparateur intensif enrichi en Dexpanthénol pour une peau durablement régénérée.',
    ingredients: 'Dexpanthenol 5%, Aqua, Glycerin, Niacinamide, Sodium Hyaluronate.',
    price: 189, originalPrice: 220, stock: 30, rating: 4.8, numReviews: 48,
    image: '', isFeatured: true, isNew: true,
    tags: ['sérum', 'réparateur', 'peau sèche'],
  },
];

const seedAdmin = {
  name: 'Admin ParaPharmacie',
  email: 'admin@parapharmacie.ma',
  password: 'Admin123!',
  role: 'admin',
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    console.log('🗑  Products cleared');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: seedAdmin.email });
    if (!existingAdmin) {
      await User.create(seedAdmin);
      console.log(`👤 Admin user created: ${seedAdmin.email} / ${seedAdmin.password}`);
    } else {
      console.log('👤 Admin already exists, skipping');
    }

    // Insert products one by one to safely trigger schema hooks
    let count = 0;
    for (const p of products) {
      await Product.create(p);
      count++;
    }
    console.log(`✅ Seeded ${count} products`);

    console.log('\n🎉 Database seeded successfully!\n');
    console.log('━'.repeat(40));
    console.log('Admin credentials:');
    console.log(`  Email:    ${seedAdmin.email}`);
    console.log(`  Password: ${seedAdmin.password}`);
    console.log('━'.repeat(40));

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();
