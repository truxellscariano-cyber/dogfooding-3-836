import React, { useEffect } from 'react';
import { useProductStore } from '../store/useProductStore';
import { mockProducts } from '../utils/mockData';
import { ProductCard } from '../components/ProductCard';
import { FilterBar } from '../components/FilterBar';

export const ProductListPage: React.FC = () => {
  const { filteredProducts, setProducts } = useProductStore();

  useEffect(() => {
    setProducts(mockProducts);
  }, [setProducts]);

  return (
    <div className="product-list-page">
      <h2>Our Products</h2>
      <FilterBar />
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="no-products">No products found matching your filters.</p>
        )}
      </div>
    </div>
  );
};
