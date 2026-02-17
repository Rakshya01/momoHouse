import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Menu() {
  const [productList, setProductList] = useState([]);
  const navigate = useNavigate();

  const getProduct = async () => {
    try {
      const response = await fetch(
        "http://localhost:9000/api/product/getAllProduct"
      );
      const data = await response.json();

      if (data.success) {
        setProductList(data.products);
      } else {
        console.error("Failed to fetch products:", data.msg);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-4 sm:px-10">
      <h1 className="text-3xl font-bold text-center text-black mb-10">
        Our Menu
      </h1>

      {productList.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 justify-items-center">
          {productList.map((product) => (
            <div
              onClick={() => {
                navigate(`/productdescription/${product._id}`, {
                  state: product, // ← still pass state so you don’t need an extra fetch
                });
              }}
              key={product._id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl cursor-pointer transform hover:scale-105 transition duration-300 max-w-sm w-full"
            >
              <img
                className="h-60 w-full object-cover"
                src={`http://localhost:9000/image/${product.image}`}
                alt={product.name}
              />

              <div className="p-5 text-center">
                <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
                <p className="text-orange-500 text-lg font-bold mb-1">
                  Rs. {product.price}
                </p>
                <p className="text-gray-600 text-sm line-clamp-2">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex justify-center">
          <h1 className="text-xl font-medium text-gray-600">Loading...</h1>
        </div>
      )}
    </div>
  );
}

export default Menu;
