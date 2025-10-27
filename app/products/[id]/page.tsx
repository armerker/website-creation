'use client';
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Layout from '../../../components/layout/Layout';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import { api } from '../../../utils/api';

export default function ProductPage() {
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await api.getProductById(id);
      setProduct(data);
    } catch (err) {
      setError('Ошибка при загрузке товара');
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share && product) {
      try {
        await navigator.share({
          title: product.title,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Ошибка при попытке поделиться');
      }
    } else {
      // Копируем ссылку в буфер обмена
      navigator.clipboard.writeText(window.location.href);
      alert('Ссылка скопирована в буфер обмена!');
    }
  };

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner />
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="text-red-500 text-center text-xl">{error}</div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="text-center text-xl">Товар не найден</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        {/* Хлебные крошки */}
        <nav className="mb-6">
          <a href="/" className="text-blue-600 hover:underline">Главная</a>
          <span className="mx-2">/</span>
          <span className="text-gray-600">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Галерея изображений */}
          <div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-4">
              <img
                src={product.images?.[currentImageIndex] || product.thumbnail}
                alt={product.title}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Миниатюры */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`border-2 rounded-lg overflow-hidden ${
                      currentImageIndex === index ? 'border-blue-500' : 'border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Информация о товаре */}
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>
            <p className="text-gray-600 mb-6">{product.description}</p>

            <div className="mb-6">
              <span className="text-4xl font-bold text-green-600">${product.price}</span>
              <span className="ml-4 text-sm text-gray-500 line-through">
                ${(product.price * 1.2).toFixed(2)}
              </span>
              <span className="ml-2 text-red-500 font-semibold">-20%</span>
            </div>

            <div className="mb-6">
              <span className="text-yellow-500 text-lg">⭐ {product.rating}</span>
              <span className="ml-4 text-gray-600">Бренд: {product.brand}</span>
              <span className="ml-4 text-gray-600">Категория: {product.category}</span>
            </div>

            <div className="mb-6">
              <span className="text-green-600 font-semibold">
                В наличии: {product.stock} шт.
              </span>
            </div>

            {/* Кнопки действий */}
            <div className="space-y-4">
              <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                Добавить в корзину
              </button>

              <button
                onClick={handleShare}
                className="w-full bg-gray-200 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
              >
                Поделиться
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}