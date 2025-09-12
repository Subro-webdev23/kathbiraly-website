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
    <div className="navbar-center hidden lg:flex w-full max-w-xl px-4">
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

        {/* Loading state */}
        {loading && query && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-md mt-1 p-2 text-center">
            <p>Loading...</p>
          </div>
        )}

        {/* Search Results */}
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
    </div>
  );
};

export default SearchBar;

{
  /* <div className="navbar-center hidden lg:flex">
      <div className="flex justify-center items-center px-4">
        <div className="flex w-lg relative">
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
                    src={
                      domain + "/" + product.image ||
                      product.image2 ||
                      product.image3 ||
                      product.image4
                    }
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
    </div> */
}
