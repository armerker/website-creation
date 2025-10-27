'use client';
import { useEffect } from 'react';
import Layout from '../components/layout/Layout';
import SearchBar from '../components/search/SearchBar';
import CategoryFilter from '../components/product/ProductFilters';
import ProductHeader from '../components/product/ProductHeader';
import ProductGrid from '../components/product/ProductGrid';
import Pagination from '../components/product/Pagination';
import { useProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';

function HomePage() {
  const {
    products,
    loading,
    error,
    currentPage,
    totalProducts,
    totalPages,
    loadProducts,
    searchProducts,
    filterByCategory
  } = useProducts();

  const { categories } = useCategories();

  // Отладка категорий
  useEffect(() => {
    console.log('=== DEBUG CATEGORIES ===');
    console.log('Categories array:', categories);
    console.log('Categories length:', categories.length);
    console.log('Type of categories:', typeof categories);
    console.log('Is array:', Array.isArray(categories));

    if (categories.length > 0) {
      console.log('First category:', categories[0]);
      console.log('Type of first category:', typeof categories[0]);
      console.log('First category value:', String(categories[0]));
    }
    console.log('=== END DEBUG ===');
  }, [categories]);

  const handlePageChange = (page: number) => {
    loadProducts(page);
  };

  return (
    <Layout>
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">Каталог товаров "Северяночка"</h1>
        <p className="text-gray-600 text-lg">
          Всего товаров в базе: <strong>{totalProducts}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <SearchBar onSearch={searchProducts} />
          <CategoryFilter
            categories={categories}
            onCategoryChange={filterByCategory}
          />
        </div>

        <div className="lg:col-span-3">
          <ProductHeader
            totalProducts={totalProducts}
            productsCount={products.length}
            currentPage={currentPage}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />

          <ProductGrid
            products={products}
            loading={loading}
            error={error}
            onReload={() => loadProducts(1)}
          />
        </div>
      </div>
    </Layout>
  );
}

export default HomePage;