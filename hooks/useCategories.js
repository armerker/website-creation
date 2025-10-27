import { useState, useEffect } from 'react';

export function useCategories() {
  const [categories, setCategories] = useState([]);

  const loadCategories = async () => {
    try {
      const response = await fetch('https://dummyjson.com/products/categories');

      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }

      const data = await response.json();
      console.log('Категории загружены:', data);

      // Извлекаем slug'ы из объектов
      const categorySlugs = data.map(item => item.slug);
      console.log('Slug категорий:', categorySlugs);

      setCategories(categorySlugs);

    } catch (err) {
      console.error('Ошибка загрузки категорий:', err);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  return {
    categories
  };
}