'use client';

export default function ProductHeader({ totalProducts, productsCount, currentPage }) {
  return (
    <div className="flex justify-between items-center mb-4">
      <p className="text-gray-600">
        Показано: <strong>{productsCount}</strong> из <strong>{totalProducts}</strong> товаров
        {currentPage > 1 && ` (Страница ${currentPage})`}
      </p>
    </div>
  );
}