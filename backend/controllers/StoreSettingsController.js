const StoreSettings = require('../models/StoreSettings');

const getSettings = async (req, res) => {
  try {
    let settings = await StoreSettings.findOne();
    if (!settings) {
      settings = await StoreSettings.create({
        name: 'GoldPara',
        email: 'contact@goldpharma.ma',
        freeShippingFrom: 200,
        phone: '+212 522 000 000',
        address: '123 Avenue Hassan II, Casablanca, Maroc',
        healthMinistryCert: 'DEC-2026-99218',
      });
    }
    res.json({ settings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const updateSettings = async (req, res) => {
  try {
    const { name, email, freeShippingFrom, phone, address, healthMinistryCert } = req.body;
    let settings = await StoreSettings.findOne();
    if (!settings) {
      settings = new StoreSettings({});
    }

    if (name !== undefined) settings.name = name;
    if (email !== undefined) settings.email = email;
    if (freeShippingFrom !== undefined) settings.freeShippingFrom = Number(freeShippingFrom) || 0;
    if (phone !== undefined) settings.phone = phone;
    if (address !== undefined) settings.address = address;
    if (healthMinistryCert !== undefined) settings.healthMinistryCert = healthMinistryCert;

    await settings.save();
    res.json({ settings });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getSettings,
  updateSettings,
};
