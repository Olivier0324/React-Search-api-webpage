import { useEffect, useState } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [searchWord, setSearchWord] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  // Fetch products on mount
  useEffect(() => {
    setLoading(true);
    fetch('https://fake-store-api.mock.beeceptor.com/api/products')
      .then(res => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Failed to fetch data", err);
        setLoading(false);
      });
  }, []);

  // Get unique categories (memoized)
  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Update filtered products when searchWord, products, or selectedCategory change
  useEffect(() => {
    setSearching(true);

    let filteredProducts = products;

    // Filter by category if not 'All'
    if (selectedCategory !== 'All') {
      filteredProducts = filteredProducts.filter(
        (item) => item.category === selectedCategory
      );
    }

    // Filter by searchWord if not empty
    if (searchWord.trim() !== '') {
      const lowerSearch = searchWord.toLowerCase();
      filteredProducts = filteredProducts.filter(item =>
        item.name.toLowerCase().includes(lowerSearch) ||
        item.brand.toLowerCase().includes(lowerSearch)
      );
    }

    setFiltered(filteredProducts);
    setSearching(false);
  }, [searchWord, products, selectedCategory]);

  return (
    <div className="bg-gray-100 min-h-screen font-sans px-10 py-10">
      <div className="max-w-md mx-auto my-4">
        <input
          type="text"
          placeholder="search any product ...."
          className="py-2 px-8 border border-gray-600 w-full rounded focus:outline-none"
          onChange={(e) => setSearchWord(e.target.value)}
          value={searchWord}
        />
      </div>

      {/* Category filter buttons */}
      <div className="flex flex-wrap gap-3 max-w-md mx-auto mb-6">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`py-2 px-4 rounded font-semibold transition-colors
              ${
                selectedCategory === category
                  ? 'bg-yellow-500 text-white'
                  : 'bg-gray-300 text-gray-800 hover:bg-yellow-400'
              }`}
          >
            {category}
          </button>
        ))}
      </div>

      <h1 className="text-gray-800 mb-4 text-center">LIST OF AVAILABLE PRODUCTS</h1>

      {(loading || searching) ? (
        <div className="flex justify-center items-center my-10">
          <svg
            className="animate-spin h-10 w-10 text-gray-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12" cy="12" r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-center justify-center max-w-6xl mx-auto">
          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div
                className="p-4 rounded shadow shadow-gray-500 bg-white"
                key={item.product_id}
              >
                <p><strong>Name:</strong> {item.name}</p>
                <img src={item.image} alt={item.name} className="mb-2" />
                <p><strong>Brand:</strong> {item.brand}</p>
                <p><strong>Category:</strong> {item.category}</p>
                <p><strong>Description:</strong> {item.description}</p>
                <p><strong>Price:</strong> ${item.price}</p>
                <p><strong>Discount:</strong> {item.discount}%</p>
              </div>
            ))
          ) : (
            <p className="text-center w-full">No products found.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
