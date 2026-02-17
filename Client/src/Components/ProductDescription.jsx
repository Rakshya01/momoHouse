import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { CartContext } from "../Content/CartProvider";

function ProductDescription() {
  const { id } = useParams(); // Get ID from route
  const location = useLocation();
  const navigate = useNavigate();
  const { dispatch } = useContext(CartContext);

  const [product, setProduct] = useState(location.state || null);

  useEffect(() => {
    if (!product && id) {
      const fetchProduct = async () => {
        try {
          const res = await fetch(
            `http://localhost:9000/api/product/getSingleProduct/${id}`
          );
          const data = await res.json();
          if (data.success) {
            setProduct(data.product);
          } else {
            console.error("Product fetch failed:", data.msg);
          }
        } catch (error) {
          console.error("Error fetching product:", error);
        }
      };
      fetchProduct();
    }
  }, [id, product]);

  if (!product) {
    return <div className="text-center mt-10">Loading product...</div>;
  }

  const { name, quantity, image, description, price } = product;

  return (
    <div className="pt-16 px-8">
      <div className="flex flex-col md:flex-row gap-6 justify-center items-start">
        <img
          className="h-80 w-full md:w-auto object-cover rounded-lg"
          src={`http://localhost:9000/image/${image}`}
          alt={name}
        />
        <div className="md:w-[500px] space-y-4">
          <h1 className="text-3xl font-semibold">{name}</h1>
          <p className="text-amber-500 text-2xl">Rs. {price}</p>
          <p className="text-gray-700">{description}</p>
          <p className="text-sm text-gray-500">
            Available Quantity: {quantity}
          </p>

          <div className="space-x-3 mt-4">
            <button
              onClick={() => {
                navigate("/payment", {
                  state: {
                    totalPrice: price,
                    OrderId: product._id,
                  },
                });
              }}
              className="bg-blue-700 text-white px-6 py-3 rounded hover:bg-blue-800"
            >
              Buy Now
            </button>

            <button
              onClick={() => {
                dispatch({ type: "AddToCart", payload: product });
              }}
              className="bg-orange-700 text-white px-6 py-3 rounded hover:bg-orange-800"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 max-w-3xl mx-auto px-4">
        <h3 className="text-lg font-semibold text-amber-600 mb-2">
          Description:
        </h3>
        <p className="text-gray-800 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

export default ProductDescription;
