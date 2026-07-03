const PromoBanner = require('../models/PromoBanner');

const createPromoBanner = async (req, res) => {
  try {
    let { imageUrl, link, order } = req.body;
    if (req.file) {
      imageUrl = `/uploads/taxonomy/${req.file.filename}`;
    }
    if (!imageUrl) {
      return res.status(400).json({ message: "L'image du banner est requise" });
    }
    const banner = await PromoBanner.create({
      imageUrl,
      link: link || '',
      order: Number(order) || 0,
    });
    res.status(201).json({ banner });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllPromoBanners = async (req, res) => {
  try {
    const banners = await PromoBanner.find().sort('order createdAt');
    res.json({ banners });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deletePromoBanner = async (req, res) => {
  try {
    const banner = await PromoBanner.findByIdAndDelete(req.params.id);
    if (!banner) {
      return res.status(404).json({ message: 'Banner non trouvé' });
    }
    res.json({ message: 'Banner supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createPromoBanner,
  getAllPromoBanners,
  deletePromoBanner,
};
