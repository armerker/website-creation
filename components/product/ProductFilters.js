'use client';

export default function CategoryFilter({ categories, onCategoryChange }) {
  return (
    <div className="mb-6">
      <select
        onChange={(e) => onCategoryChange(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">Все категории</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      <p className="text-xs text-gray-500 mt-1">Категорий: {categories.length}</p>
    </div>
  );
}