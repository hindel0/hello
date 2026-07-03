const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const protect = require('../middleware/auth');

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

const generateTemporaryPassword = () =>
  `Pro-${Math.random().toString(36).slice(2)}-${Date.now()}`;

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Tous les champs sont requis' });

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });

    const user = await User.create({ name, email, password });
    const token = signToken(user._id);

    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/register-business
router.post('/register-business', async (req, res) => {
  try {
    const { pharmacyName, iceNumber, city, professionalPhone, email } = req.body;
    if (!pharmacyName || !iceNumber || !city || !professionalPhone || !email) {
      return res.status(400).json({ message: 'Tous les champs professionnels sont requis' });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Cet email est deja utilise' });
    }

    const user = await User.create({
      name: pharmacyName,
      email,
      password: generateTemporaryPassword(),
      phone: professionalPhone,
      business: {
        isProfessional: true,
        isVerified: false,
        pharmacyName,
        iceNumber,
        city,
        professionalPhone,
      },
    });

    res.status(201).json({
      message: 'Demande professionnelle recue',
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: 'Email et mot de passe requis' });

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });

    const token = signToken(user._id);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json({ user: req.user });
});

// PUT /api/auth/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, address },
      { new: true, runValidators: true }
    );
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
