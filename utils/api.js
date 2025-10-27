import axios from 'axios';

const BASE_URL = 'https://dummyjson.com';

export const api = {
  // Получить все товары
  getAllProducts: async () => {
    const response = await axios.get(`${BASE_URL}/products`);
    return response.data;
  },

  // Получить товар по ID
  getProductById: async (id) => {
    const response = await axios.get(`${BASE_URL}/products/${id}`);
    return response.data;
  },

  // Получить товары по категории
  getProductsByCategory: async (category) => {
    const response = await axios.get(`${BASE_URL}/products/category/${category}`);
    return response.data;
  },

  // Поиск товаров
  searchProducts: async (query) => {
    const response = await axios.get(`${BASE_URL}/products/search?q=${query}`);
    return response.data;
  },

  // Получить все категории
  getCategories: async () => {
    const response = await axios.get(`${BASE_URL}/products/categories`);
    return response.data;
  }
};