import { create } from 'zustand';
import { Product, FilterOptions } from '../types';

interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  filters: FilterOptions;
  setProducts: (products: Product[]) => void;
  setFilters: (filters: Partial<FilterOptions>) => void;
  applyFilters: () => void;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  filteredProducts: [],
  filters: {
    category: 'all',
    minPrice: 0,
    maxPrice: Infinity,
    searchQuery: '',
  },

  setProducts: (products) => {
    set({ products, filteredProducts: products });
  },

  setFilters: (newFilters) => {
    set({ filters: { ...get().filters, ...newFilters } });
    get().applyFilters();
  },

  applyFilters: () => {
    const { products, filters } = get();

    const filtered = products.filter(product => {
      const matchesCategory = filters.category === 'all' || product.category === filters.category;
      const matchesPrice = product.price >= filters.minPrice && product.price <= filters.maxPrice;
      const matchesSearch = product.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(filters.searchQuery.toLowerCase());

      return matchesCategory && matchesPrice && matchesSearch;
    });

    set({ filteredProducts: filtered });
  },
}));
