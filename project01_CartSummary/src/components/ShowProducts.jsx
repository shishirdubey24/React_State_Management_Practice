
import { fetchData } from "../utility/fetchData";
import { useState,useRef } from "react";

const ShowProducts = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
   const timerRef = useRef(null);
  const handleClick = async () => {
    const res = await fetchData();
    setProducts(res);
    console.log(res);
  };
  
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
     clearTimeout(timerRef.current);
     timerRef.current= setTimeout(()=>{
      const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(e.target.value.toLowerCase())
      );
      setProducts(filteredProducts);
     })
  };
  const handleAddToCart = (id) => {
    setTimeout(() => {
      alert(`Product with ID ${id} added to cart!`);
    }, 3000);
  };

  return (
    <div className="pt-4 px-4">
      <button
        onClick={handleClick}
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow"
      >
        Show Products
      </button>

      {/* Search Input */}
      <div className="mt-6 mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full max-w-md px-4 py-3 border border-gray-300 rounded-lg shadow-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
        />
      </div>

      {/* Product Grid */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 w-full">
        {products.map((product) => (
          <li
            key={product.id}
            className="border border-gray-300 rounded-xl p-5 shadow-md hover:shadow-lg transition duration-200"
          >
            <h2 className="text-lg font-semibold text-gray-800">
              {product.title}
            </h2>

            <p className="text-black font-bold text-xl mt-3">
              ${product.price}
            </p>

            <button
              onClick={() => handleAddToCart(product.id)}
              className="mt-4 w-full bg-blue-500 hover:bg-blue-700 active:scale-95 text-white font-medium py-2 px-4 rounded-lg transition duration-200"
            >
              View Product
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShowProducts;
