const isObjectId = (value) => /^[0-9a-fA-F]{24}$/.test(String(value || ''));

const validateRequired = (fields) => (req, res, next) => {
  const missing = fields.filter((field) => !String(req.body[field] || '').trim());
  if (missing.length) {
    return res.status(400).json({ message: `Champs requis: ${missing.join(', ')}` });
  }
  next();
};

const validateOptionalObjectIds = (fields) => (req, res, next) => {
  for (const field of fields) {
    if (req.body[field] && !isObjectId(req.body[field])) {
      return res.status(400).json({ message: `${field} invalide` });
    }
  }
  next();
};

module.exports = { isObjectId, validateRequired, validateOptionalObjectIds };
