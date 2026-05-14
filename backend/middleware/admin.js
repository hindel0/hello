const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') return next();
  res.status(403).json({ message: 'Accès refusé — réservé aux administrateurs' });
};

module.exports = adminOnly;
