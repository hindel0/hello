const DoubleBanner = require('../models/DoubleBanner');
const PopularCategory = require('../models/PopularCategory');

// GET /api/promotions/double-banners
const getDoubleBanners = async (req, res) => {
  try {
    let doubleBanner = await DoubleBanner.findOne();
    if (!doubleBanner) {
      // Create a default empty config if not found
      doubleBanner = await DoubleBanner.create({ leftBanners: [], rightBanners: [] });
    }
    // Graceful backward compatibility handling
    if (!doubleBanner.leftBanners) doubleBanner.leftBanners = [];
    if (!doubleBanner.rightBanners) doubleBanner.rightBanners = [];

    res.json({ doubleBanner });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/promotions/double-banners/add
const addDoubleBannerSlide = async (req, res) => {
  try {
    const { side } = req.body; // 'left' or 'right'
    let imageUrl = req.body.imageUrl;

    // Handle files if uploaded via multer
    if (req.file) {
      imageUrl = `/uploads/taxonomy/${req.file.filename}`;
    }

    if (!imageUrl) {
      return res.status(400).json({ message: 'L\'image du slide est requise' });
    }

    if (side !== 'left' && side !== 'right') {
      return res.status(400).json({ message: 'Le paramètre side doit être left ou right' });
    }

    const link = req.body.link || '';

    let doubleBanner = await DoubleBanner.findOne();
    if (!doubleBanner) {
      doubleBanner = new DoubleBanner({ leftBanners: [], rightBanners: [] });
    }

    const newSlide = { imageUrl, link };
    if (side === 'left') {
      doubleBanner.leftBanners.push(newSlide);
    } else {
      doubleBanner.rightBanners.push(newSlide);
    }

    await doubleBanner.save();
    res.status(200).json({ doubleBanner });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/promotions/double-banners/:side/:slideId
const deleteDoubleBannerSlide = async (req, res) => {
  try {
    const { side, slideId } = req.params;

    if (side !== 'left' && side !== 'right') {
      return res.status(400).json({ message: 'Le paramètre side doit être left ou right' });
    }

    let doubleBanner = await DoubleBanner.findOne();
    if (!doubleBanner) {
      return res.status(404).json({ message: 'Configuration Double Banners non trouvée' });
    }

    if (side === 'left') {
      doubleBanner.leftBanners = doubleBanner.leftBanners.filter(
        (slide) => slide._id.toString() !== slideId
      );
    } else {
      doubleBanner.rightBanners = doubleBanner.rightBanners.filter(
        (slide) => slide._id.toString() !== slideId
      );
    }

    await doubleBanner.save();
    res.status(200).json({ doubleBanner });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/promotions/popular-categories
const getPopularCategories = async (req, res) => {
  try {
    let categories = await PopularCategory.find().sort('order');
    
    // Seed initial popular categories if collection is empty
    if (categories.length === 0) {
      const defaultCategories = [
        {
          name: 'Soins & Beauté',
          to: '/soins-beaute/visage',
          image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&h=1350&q=85',
          imageAlt: 'Routine soins visage, masque et produits beauté sur fond pastel doux',
          order: 1,
        },
        {
          name: 'Corps',
          to: '/soins-beaute/corps',
          image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&h=1350&q=85',
          imageAlt: 'Soin du corps minimaliste, texture lumineuse et élégante',
          order: 2,
        },
        {
          name: 'Hygiène',
          to: '/products?category=hygiene',
          image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&h=1350&q=85',
          imageAlt: 'Femme souriante, cheveux propres et ambiance fraîche lumineuse',
          order: 3,
        },
        {
          name: 'Bébé & Maman',
          to: '/products?category=bebe-et-maman',
          image: 'https://images.unsplash.com/photo-1546015720-b8b30df5aa27?auto=format&fit=crop&w=900&h=1350&q=85',
          imageAlt: 'Maman et bébé dans une lumière douce et pastel',
          order: 4,
        },
        {
          name: 'Homme',
          to: '/products?category=homme',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&h=1350&q=85',
          imageAlt: 'Portrait lumineux d un homme moderne, bien rasé et soigné',
          order: 5,
        },
        {
          name: 'Santé',
          to: '/products?category=sante',
          image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&h=1350&q=85',
          imageAlt: 'Produits de parapharmacie et bien-être sur fond clair et élégant',
          order: 6,
        },
      ];
      categories = await PopularCategory.insertMany(defaultCategories);
    }
    
    res.json({ categories });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/promotions/popular-categories/:id/image
const updatePopularCategoryImage = async (req, res) => {
  try {
    let imageUrl = req.body.imageUrl;

    if (req.file) {
      imageUrl = `/uploads/taxonomy/${req.file.filename}`;
    }

    if (!imageUrl) {
      return res.status(400).json({ message: 'L\'image de la catégorie est requise' });
    }

    const category = await PopularCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Catégorie populaire non trouvée' });
    }

    category.image = imageUrl;
    await category.save();

    res.json({ category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getDoubleBanners,
  addDoubleBannerSlide,
  deleteDoubleBannerSlide,
  getPopularCategories,
  updatePopularCategoryImage,
};
