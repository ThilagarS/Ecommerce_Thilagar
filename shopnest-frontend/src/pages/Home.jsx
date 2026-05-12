import { useState, useEffect } from 'react';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await api.get(`/products${search ? `?search=${search}` : ''}`);
        let data = Array.isArray(res.data) ? res.data : [];
        if (sort === 'low-to-high') data.sort((a, b) => a.price - b.price);
        if (sort === 'high-to-low') data.sort((a, b) => b.price - a.price);
        if (sort === 'popularity') data.sort((a, b) => b.rating - a.rating);
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products", error);
        setError('Unable to load products right now.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, sort]);

  return (
    <div>
      <section className="text-center py-12 bg-blue-50 dark:bg-gray-800 rounded-lg mb-8">
        <h1 className="text-4xl font-bold mb-4">Welcome to ShopNest</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">Smart shopping made simple and affordable.</p>
      </section>

      <div className="flex flex-col md:flex-row justify-between mb-6">
        <input 
          type="text" 
          placeholder="Search products..." 
          className="border p-2 rounded w-full md:w-1/3 mb-4 md:mb-0 dark:bg-gray-700 dark:border-gray-600"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select 
          className="border p-2 rounded dark:bg-gray-700 dark:border-gray-600"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="popularity">Popularity</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      {loading && (
        <div className="text-center py-16 text-gray-600 dark:text-gray-300">Loading products...</div>
      )}
      {!loading && error && (
        <div className="text-center py-16 text-red-600">{error}</div>
      )}
      {!loading && !error && products.length === 0 && (
        <div className="text-center py-16 text-gray-600 dark:text-gray-300">No products found.</div>
      )}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
