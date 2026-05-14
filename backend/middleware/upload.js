const fs = require('fs');
const path = require('path');
const multer = require('multer');

const uploadDir = path.join(__dirname, '..', 'uploads', 'taxonomy');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safeName = path
      .basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    cb(null, `${Date.now()}-${safeName || 'image'}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (!file.mimetype.startsWith('image/')) {
    return cb(new Error('Seules les images sont autorisées'));
  }
  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 3 * 1024 * 1024 },
});

const imageUrl = (req) => {
  if (!req.file) return null;
  return `/uploads/taxonomy/${req.file.filename}`;
};

const uploadedFileUrl = (file) => {
  if (!file) return null;
  return `/uploads/taxonomy/${file.filename}`;
};

const uploadedFieldUrls = (req, fieldName) => {
  const files = req.files?.[fieldName] || [];
  return files.map(uploadedFileUrl).filter(Boolean);
};

module.exports = { upload, imageUrl, uploadedFileUrl, uploadedFieldUrls };
