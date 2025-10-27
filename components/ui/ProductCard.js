import Link from 'next/link';

export default function ProductCard({ product }) {
  // Проверяем что product существует
  if (!product) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 overflow-hidden">
        <img
          src={product.thumbnail || '/placeholder-image.jpg'}
          alt={product.title || 'Product image'}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
          {product.title || 'Без названия'}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description || 'Описание отсутствует'}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-green-600">
            ${product.price || '0'}
          </span>
          <span className="text-sm text-gray-500">
            ⭐ {product.rating || '0'}
          </span>
        </div>
        <Link href={`/products/${product.id}`}>
          <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition-colors">
            Подробнее
          </button>
        </Link>
      </div>
    </div>
  );
}