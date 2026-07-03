export const isVerifiedBusinessUser = (user) =>
  Boolean(user?.business?.isProfessional && user?.business?.isVerified) || user?.role === 'B2B';

export const getDisplayPricing = (product, user) => {
  const regularPrice = Number(product?.price ?? 0);
  const wholesalePrice = Number(product?.wholesalePrice ?? product?.wholesale_price ?? 0);
  const hasWholesalePrice = Number.isFinite(wholesalePrice) && wholesalePrice > 0;
  const showWholesale = isVerifiedBusinessUser(user) && hasWholesalePrice;

  return {
    price: showWholesale ? wholesalePrice : regularPrice,
    regularPrice,
    wholesalePrice: hasWholesalePrice ? wholesalePrice : null,
    showWholesale,
    badge: showWholesale ? 'Tarif Grossiste (Min. 12 units)' : '',
  };
};
