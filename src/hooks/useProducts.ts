import { useState, useEffect } from 'react';
import { products, categories, Product, Category } from '../data/data';

export const useProducts = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setAllProducts(products);
      setAllCategories(categories);
      setLoading(false);
    }, 100);
  }, []);

  return {
    products: allProducts,
    categories: allCategories,
    loading,
  };
};
