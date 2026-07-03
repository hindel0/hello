const B2BRequest = require('../models/B2BRequest');
const User = require('../models/User');

const generateTemporaryPassword = () =>
  `Pro-${Math.random().toString(36).slice(2, 10)}-${Date.now()}`;

// POST /api/b2b-requests — public
const createB2BRequest = async (req, res) => {
  try {
    const { nomParapharmacie, ice, ville, telephone, email, password } = req.body;

    if (!nomParapharmacie || !ice || !ville || !telephone || !email || !password) {
      return res.status(400).json({ message: 'Tous les champs professionnels et le mot de passe sont requis' });
    }

    // Check if there is already a pending or approved request for this email
    const existingRequest = await B2BRequest.findOne({ email });
    if (existingRequest && existingRequest.status === 'approuve') {
      return res.status(409).json({ message: 'Un compte professionnel a déjà été validé pour cet email' });
    }

    const b2bRequest = await B2BRequest.create({
      nomParapharmacie,
      ice,
      ville,
      telephone,
      email,
      password,
      status: 'en_attente',
    });

    res.status(201).json({
      message: 'Demande professionnelle reçue',
      b2bRequest,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/b2b-requests — admin only
const getAllB2BRequests = async (req, res) => {
  try {
    const requests = await B2BRequest.find().sort('-createdAt');
    res.json({ requests });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/b2b-requests/:id/status — admin only
const updateB2BRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approuve', 'refuse'].includes(status)) {
      return res.status(400).json({ message: 'Statut invalide' });
    }

    const request = await B2BRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Demande non trouvée' });
    }

    request.status = status;
    await request.save();

    if (status === 'approuve') {
      // Find or create the user
      let user = await User.findOne({ email: request.email });

      if (user) {
        user.business = {
          isProfessional: true,
          isVerified: true,
          pharmacyName: request.nomParapharmacie,
          iceNumber: request.ice,
          city: request.ville,
          professionalPhone: request.telephone,
        };
        // Also update phone if empty
        if (!user.phone) {
          user.phone = request.telephone;
        }
        if (request.password) {
          user.password = request.password;
        }
        await user.save();
      } else {
        user = await User.create({
          name: request.nomParapharmacie,
          email: request.email,
          password: request.password || generateTemporaryPassword(),
          phone: request.telephone,
          business: {
            isProfessional: true,
            isVerified: true,
            pharmacyName: request.nomParapharmacie,
            iceNumber: request.ice,
            city: request.ville,
            professionalPhone: request.telephone,
          },
        });
      }
    } else if (status === 'refuse') {
      // If user exists, deactivate their professional status
      const user = await User.findOne({ email: request.email });
      if (user && user.business) {
        user.business.isVerified = false;
        await user.save();
      }
    }

    res.json({
      message: `Demande ${status === 'approuve' ? 'approuvée' : 'refusée'} avec succès`,
      b2bRequest: request,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteB2BRequest = async (req, res) => {
  try {
    const request = await B2BRequest.findByIdAndDelete(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Demande non trouvee' });
    }

    res.json({ message: 'Demande B2B supprimee avec succes' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createB2BRequest,
  getAllB2BRequests,
  updateB2BRequestStatus,
  deleteB2BRequest,
};
