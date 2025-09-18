import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, Search, ShoppingCart, Menu, X } from "lucide-react";
import domain from "../../api/domain";
import { productSearch } from "../../api/productApi";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const searchProducts = async (searchQuery) => {
    if (searchQuery.trim() === "") {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const response = await productSearch(searchQuery);
      //   const data = await response.json();
      setResults(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchProducts(query);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [query]);

  const handleProductClick = (id) => {
    navigate(`/product-details/${id}`);
    setQuery("");
    setResults([]);
  };

  return (
    <div className="w-full max-w-2xl mx-auto relative">
      {/* Search Bar Container */}
      <div className="group  flex items-center bg-white p-1.5 rounded-xl border border-orange-400 shadow-sm  focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200 transition-all duration-300">
        <span className="pl-3 pr-2 text-orange-400 group-focus-within:rotate-[360deg] duration-600">
          {/* Search Icon on the left */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </span>
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Search for products..."
          className="w-full bg-transparent focus:outline-none text-base text-gray-700"
        />
        <button className="flex-shrink-0 cursor-pointer flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white transition-all duration-300">
          {/* Search Icon inside the button */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      </div>



      {/* Loading state */}
      {loading && query && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-md mt-2 p-2 text-center z-10">
          <p>Loading...</p>
        </div>
      )}

      {/* Search Results */}
      {results.length > 0 && !loading && query && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-lg mt-2 z-10 overflow-hidden">
          {results.map((product) => (
            <div
              key={product.id}
              onClick={() => handleProductClick(product.id)}
              className="flex items-center p-3 hover:bg-gray-100 cursor-pointer"
            >
              <img
                src={`${domain}/${product.image || product.image2 || product.image3 || product.image4}`}
                alt={product.name}
                className="w-12 h-12 object-cover rounded-md mr-3"
              />
              <span className="text-md text-gray-800">{product.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;

{
  /*<div className="navbar-center hidden lg:flex w-full px-4">
      <div className="flex justify-center items-center w-full relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Search Products..."
          className="input input-bordered w-full h-12 text-base md:text-lg border-2 focus:border-amber-600 focus:outline-none rounded-l-md"
        />
        <button className="btn h-12 px-4 md:px-6 bg-amber-500 -ml-2 hover:bg-amber-600 text-white rounded-r-md rounded-l-none text-base md:text-lg">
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
                  src={
                    domain + "/" + product.image ||
                    product.image2 ||
                    product.image3 ||
                    product.image4
                  }
                  alt={product.name}
                  className="w-10 h-10 md:w-12 md:h-12 object-cover rounded-md mr-2"
                />
                <span className="text-sm md:text-lg">{product.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div> */
}
