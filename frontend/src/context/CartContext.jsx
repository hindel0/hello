/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/api';

const CartContext = createContext();
const OBJECT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;
const isValidObjectId = (id) => typeof id === 'string' && OBJECT_ID_PATTERN.test(id);
const normalizeText = (value = '') => String(value)
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/\.{2,}|…/g, ' ')
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const productKey = (item) => String(item?._id || item?.id || item?.product || '');
const getProductName = (product) => product?.name || product?.title || '';
const getBrandName = (product) => (
  typeof product?.brand === 'object' ? product.brand?.name : product?.brand
);
const getSearchText = (product) => normalizeText([
  getProductName(product),
  getBrandName(product),
  product?.slug,
  product?.category,
  product?.subCategory,
].filter(Boolean).join(' '));
const getSearchTokens = (product) => (
  getSearchText(product)
    .split(' ')
    .filter((token) => token.length >= 3)
);

const findMatchingDbProduct = (item, products) => {
  const key = productKey(item);
  if (isValidObjectId(key)) {
    const directMatch = products.find((product) => String(product._id) === key);
    if (directMatch) return directMatch;
  }

  const idMatch = products.find((product) => (
    String(product.id || '') === key
    || String(product._id || '') === String(item?.id || '')
  ));
  if (idMatch) return idMatch;

  const itemText = getSearchText(item);
  if (!itemText) return null;

  const exactMatch = products.find((product) => {
    const productText = getSearchText(product);
    return productText === itemText
      || productText.includes(itemText)
      || itemText.includes(productText);
  });
  if (exactMatch) return exactMatch;

  const itemTokens = getSearchTokens(item);
  const scoredMatches = products
    .map((product) => {
      const productText = getSearchText(product);
      const sharedTokens = itemTokens.filter((token) => productText.includes(token));
      const brandMatches = normalizeText(getBrandName(item))
        && normalizeText(getBrandName(product)) === normalizeText(getBrandName(item));

      return {
        product,
        score: sharedTokens.length + (brandMatches ? 2 : 0),
      };
    })
    .filter((match) => match.score >= Math.min(2, itemTokens.length))
    .sort((a, b) => b.score - a.score);

  return scoredMatches[0]?.product || null;
};

const mergeCartItemWithDbProduct = (item, product) => ({
  ...item,
  _id: product._id,
  id: product._id,
  name: product.name,
  title: product.name,
  price: item.price || product.price,
  image: product.image || product.images?.[0] || item.image,
  images: product.images?.length ? product.images : item.images,
});

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart')) || []; }
    catch { return []; }
  });
  
  const [dbProducts, setDbProducts] = useState([]);

  // Fetch real database products on mount to hydrate existing cart items and new additions
  useEffect(() => {
    api.get('/products')
      .then(({ data }) => {
        const productsList = data.products || data || [];
        setDbProducts(productsList);

        // Hydrate existing cart items that might have mock or truncated data
        setCartItems(currentItems => {
          let changed = false;

          const updated = currentItems.map(item => {
            const isTruncated = item.name && item.name.endsWith('...');
            const match = findMatchingDbProduct(item, productsList);

            if (match && (!isValidObjectId(productKey(item)) || isTruncated || item._id !== match._id)) {
              changed = true;
              return mergeCartItemWithDbProduct(item, match);
            }

            return item;
          });

          return changed ? updated : currentItems;
        });
      })
      .catch(err => {
        console.error('Failed to load products in CartContext:', err);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    let resolvedProduct = { ...product };
    const isTruncated = product.name && product.name.endsWith('...');
    const match = findMatchingDbProduct(product, dbProducts);

    // Resolve name and ID mismatch directly at add time
    if (match && (!isValidObjectId(productKey(product)) || isTruncated || product._id !== match._id)) {
      resolvedProduct = mergeCartItemWithDbProduct(product, match);
    } else if (!resolvedProduct._id && resolvedProduct.id) {
      resolvedProduct._id = resolvedProduct.id;
    }

    setCartItems(prev => {
      const existing = prev.find(i => i._id === resolvedProduct._id);
      if (existing) {
        toast.success(`Quantité mise à jour (${existing.quantity + quantity})`, { id: `cart-${resolvedProduct._id}` });
        return prev.map(i => i._id === resolvedProduct._id
          ? { ...i, quantity: i.quantity + quantity }
          : i
        );
      }
      toast.success(`${resolvedProduct.name} ajouté au panier`, { id: `cart-${resolvedProduct._id}` });
      return [...prev, { ...resolvedProduct, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => {
      const item = prev.find(i => i._id === productId);
      if (item) toast(`${item.name} retiré du panier`, { icon: '🗑️', id: `remove-${productId}` });
      return prev.filter(i => i._id !== productId);
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) return removeFromCart(productId);
    setCartItems(prev => prev.map(i => i._id === productId ? { ...i, quantity } : i));
  };

  const clearCart = () => {
    setCartItems([]);
    toast('Panier vidé', { icon: '🛒' });
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};
