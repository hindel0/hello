const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Order = require('../models/Order');
const Product = require('../models/Product');
const protect = require('../middleware/auth');
const adminOnly = require('../middleware/admin');

// GET /api/orders/analytics/summary - admin analytics
router.get('/analytics/summary', protect, adminOnly, async (req, res) => {
  try {
    const [totalOrders, totalRevenue, recentOrders] = await Promise.all([
      Order.countDocuments(),
      Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
      Order.find().sort('-createdAt').limit(5).populate('user', 'name'),
    ]);

    res.json({
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0,
      recentOrders,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/orders - create new order
router.post('/', protect, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod = 'cod' } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Aucun article dans la commande' });
    }

    if (!shippingAddress?.name || !shippingAddress?.phone || !shippingAddress?.address || !shippingAddress?.city) {
      return res.status(400).json({ message: 'Adresse de livraison incomplete' });
    }

    if (!['cod', 'card', 'paypal'].includes(paymentMethod)) {
      return res.status(400).json({ message: 'Methode de paiement invalide' });
    }

    const invalidItem = items.find(item => !mongoose.Types.ObjectId.isValid(item.product));
    if (invalidItem) {
      return res.status(400).json({ message: 'Produit invalide dans la commande' });
    }

    const quantitiesByProduct = new Map();
    for (const item of items) {
      const productId = String(item.product);
      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1) {
        return res.status(400).json({ message: 'Quantite invalide dans la commande' });
      }

      quantitiesByProduct.set(productId, (quantitiesByProduct.get(productId) || 0) + quantity);
    }

    const productIds = [...quantitiesByProduct.keys()];
    const products = await Product.find({ _id: { $in: productIds }, isActive: true });
    const productsById = new Map(products.map(product => [product._id.toString(), product]));
    const hasWholesaleAccess = Boolean(req.user.business?.isProfessional && req.user.business?.isVerified);

    const orderItems = [];
    for (const [productId, quantity] of quantitiesByProduct) {
      const product = productsById.get(productId);

      if (!product) {
        return res.status(400).json({ message: `Produit indisponible: ${productId}` });
      }

      if (product.stock < quantity) {
        return res.status(400).json({ message: `Stock insuffisant pour ${product.name}` });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: hasWholesaleAccess && product.wholesalePrice ? product.wholesalePrice : product.price,
        quantity,
        image: product.image || product.images?.[0] || '',
      });
    }

    const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shippingCost = subtotal >= 200 ? 0 : 30;

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      subtotal,
      shippingCost,
      total: subtotal + shippingCost,
    });

    await Promise.all(orderItems.map(item =>
      Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
    ));

    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/my - current user's orders
router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders - admin: all orders
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const { status, statuses, page = 1, limit = 20 } = req.query;
    const requestedStatuses = statuses
      ? String(statuses).split(',').map(value => value.trim()).filter(Boolean)
      : [];
    const filter = requestedStatuses.length > 0
      ? { status: { $in: requestedStatuses } }
      : status ? { status } : {};
    const skip = (Number(page) - 1) * Number(limit);

    const [orders, total] = await Promise.all([
      Order.find(filter).populate('user', 'name email role business').sort('-createdAt').skip(skip).limit(Number(limit)),
      Order.countDocuments(filter),
    ]);
    res.json({ orders, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/orders/:id - get single order
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email role business');
    if (!order) return res.status(404).json({ message: 'Commande non trouvee' });

    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Acces refuse' });
    }

    res.json({ order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/orders/:id/status - admin update status
router.put('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status, trackingNumber } = req.body;
    const allowedStatuses = ['pending', 'processing', 'ready_to_ship', 'shipped', 'delivered', 'cancelled'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Statut invalide' });
    }

    const update = { status };
    if (trackingNumber !== undefined) update.trackingNumber = String(trackingNumber).trim();
    if (status === 'delivered') update.deliveredAt = new Date();

    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!order) return res.status(404).json({ message: 'Commande non trouvee' });
    res.json({ order });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
