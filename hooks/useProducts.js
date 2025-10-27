import { useState, useEffect } from 'react';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const productsPerPage = 30;

  const loadProducts = async (page = 1) => {
    try {
      setLoading(true);
      setError('');

      const skip = (page - 1) * productsPerPage;
      const response = await fetch(`https://dummyjson.com/products?limit=${productsPerPage}&skip=${skip}`);

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data.products || []);
      setTotalProducts(data.total || 0);
      setCurrentPage(page);

    } catch (err) {
      console.error('Ошибка загрузки товаров:', err);
      setError('Не удалось загрузить товары');
    } finally {
      setLoading(false);
    }
  };

  const searchProducts = async (query) => {
    if (!query.trim()) {
      loadProducts(1);
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`);

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data.products || []);
      setTotalProducts(data.total || data.products?.length || 0);
      setCurrentPage(1);

    } catch (err) {
      console.error('Ошибка поиска:', err);
      setError('Ошибка при поиске товаров');
    } finally {
      setLoading(false);
    }
  };

  const filterByCategory = async (category) => {
    if (!category) {
      loadProducts(1);
      return;
    }

    try {
      setLoading(true);
      setError('');

      const response = await fetch(`https://dummyjson.com/products/category/${category}`);

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data.products || []);
      setTotalProducts(data.total || data.products?.length || 0);
      setCurrentPage(1);

    } catch (err) {
      console.error('Ошибка фильтрации:', err);
      setError('Ошибка при фильтрации товаров');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts(1);
  }, []);

  const totalPages = Math.ceil(totalProducts / productsPerPage);

  return {
    products,
    loading,
    error,
    currentPage,
    totalProducts,
    totalPages,
    loadProducts,
    searchProducts,
    filterByCategory
  };
}