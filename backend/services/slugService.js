const slugify = (value = '') =>
  value
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const createUniqueSlug = async (Model, name, currentId = null) => {
  const baseSlug = slugify(name) || 'item';
  let slug = baseSlug;
  let suffix = 1;

  while (true) {
    const query = { slug };
    if (currentId) query._id = { $ne: currentId };
    const exists = await Model.exists(query);
    if (!exists) return slug;
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }
};

module.exports = { slugify, createUniqueSlug };
