/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useMemo, useState, useEffect } from 'react';
import productsData from '../data/productsData';
import api from '../lib/api';

const ProductContext = createContext(null);

const normalizeProduct = (product) => {
  const normalizedId = product._id || product.id || crypto.randomUUID();
  const normalizedName = product.name || product.title || '';
  const normalizedImage = product.image || product.images?.[0] || '';

  return {
    ...product,
    id: product.id || normalizedId,
    _id: normalizedId,
    title: product.title || normalizedName,
    name: normalizedName,
    image: normalizedImage,
    images: product.images?.length ? product.images : normalizedImage ? [normalizedImage] : [],
    rating: product.rating ?? 4.7,
    numReviews: product.numReviews ?? 0,
    isNew: product.isNew ?? false,
  };
};

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => productsData.map(normalizeProduct));

  useEffect(() => {
    api.get('/products')
      .then(({ data }) => {
        const fetched = data.products || data;
        if (Array.isArray(fetched) && fetched.length > 0) {
          setProducts(fetched.map(normalizeProduct));
        }
      })
      .catch((err) => {
        console.error('Error fetching products from backend:', err);
      });
  }, []);

  const addProduct = useCallback((newProduct) => {
    const productToAdd = normalizeProduct({
      ...newProduct,
      id: newProduct.id || `gp-${Date.now()}`,
      category: newProduct.category || 'soins-et-beaute',
      stock: Number(newProduct.stock ?? 0),
      price: Number(newProduct.price ?? 0),
      wholesalePrice: newProduct.wholesalePrice ? Number(newProduct.wholesalePrice) : null,
      originalPrice: newProduct.originalPrice ? Number(newProduct.originalPrice) : null,
    });

    setProducts((currentProducts) => [productToAdd, ...currentProducts]);
    return productToAdd;
  }, []);

  const value = useMemo(() => ({
    products,
    addProduct,
    getProductById: (id) => products.find((product) => product._id === id || product.id === id),
  }), [addProduct, products]);

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error('useProducts doit etre utilise dans un ProductProvider.');
  }

  return context;
}
