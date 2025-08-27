import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, Search, ShoppingCart, Menu, X } from "lucide-react";
import domain from "../../api/domain";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Function to handle input change
  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  // Function to handle search
  const searchProducts = async (searchQuery) => {
    if (searchQuery.trim() === "") {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(`http://18.141.225.53:3000/products/search/${searchQuery}`);
      const data = await response.json();
      setResults(data.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // UseEffect to trigger search when the query changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchProducts(query);
    }, 500); // Debounce search by 500ms to avoid too many API calls
    return () => clearTimeout(timeoutId); // Cleanup timeout on component unmount
  }, [query]);

  const handleProductClick = (id) => {
    navigate(`/product-details/${id}`);
    setQuery('');
    setResults([]);
  };

  return (
    <div className="navbar-center hidden lg:flex">
      <div className="flex justify-center items-center px-4">
        <div className="flex w-xl relative">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Search Products..."
            className="input input-bordered w-full h-12 text-lg border-2 focus:border-amber-600 focus:outline-none rounded-l-md"
          />
          <button className="btn h-12 px-6 bg-amber-500 -ml-2 hover:bg-amber-600 text-white rounded-r-md rounded-l-none text-lg">
            <Search size={22} />
          </button>
          {loading && query && (
            <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-md mt-1 p-2 text-center">
              <p>Loading...</p>
            </div>
          )}
          {results.length > 0 && !loading && query && (
            <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-md mt-1">
              {results.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product.id)}
                  className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
                >
                  <img
                    src={domain + "/"+ product.image || product.image2 || product.image3 || product.image4}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-md mr-2"
                  />
                  <span className="text-lg">{product.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
