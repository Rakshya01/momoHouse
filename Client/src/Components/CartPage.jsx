import { useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { CartContext } from "../Content/CartProvider";

function CartPage() {
  const { state, dispatch } = useContext(CartContext);
  const navigate = useNavigate();

  // Calculate total price and item count
  const totalPrice = state.items.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0
  );
  const totalItem = state.items.reduce((acc, item) => acc + item.quantity, 0);

  // Flat shipping fee calculation (Rs 5 per item)
  const shippingFee = totalItem * 5;

  // Function to create order by calling backend API
const createOrder = async () => {
  const product = state.items.map((item) => ({
    _id: item._id,
    quantity: item.quantity,
    price: item.price,
  }));

  try {
    const response = await fetch("http://localhost:9000/api/order/createOrder", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product }),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      const orderId = result.orderId;  // <-- fixed here

      dispatch({ type: "ClearCart" });

      navigate("/payment", {
        state: {
          totalPrice: totalPrice + shippingFee,
          OrderId: orderId,
        },
      });
    } else {
      console.error("Order failed:", result.msg);
      alert(`Order failed: ${result.msg || "Unknown error"}`);
    }
  } catch (error) {
    console.error("Error placing order:", error);
    alert("Error placing order. Please try again.");
  }
};


  return (
    <div className="pt-16 px-6 min-h-screen bg-gray-50">
      {state.items.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          {/* Cart Items */}
          <div className="flex-1 space-y-6">
            {state.items.map((item) => (
              <div
                key={item._id}
                className="bg-white shadow-md rounded-xl flex flex-col sm:flex-row items-center justify-between p-4"
              >
                <img
                  className="w-24 h-24 object-cover rounded-lg"
                  src={`http://localhost:9000/image/${item.image}`}
                  alt={item.name}
                />
                <div className="sm:w-1/3 text-center sm:text-left mt-3 sm:mt-0">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-orange-600 font-bold mt-1">
                    Rs. {item.price}
                  </p>
                </div>
                <div className="flex items-center gap-3 mt-3 sm:mt-0">
                  <button
                    onClick={() =>
                      dispatch({ type: "Decrement", payload: item._id })
                    }
                    className="bg-gray-300 hover:bg-gray-400 rounded w-8 h-8"
                  >
                    -
                  </button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() =>
                      dispatch({ type: "Increment", payload: item._id })
                    }
                    className="bg-gray-300 hover:bg-gray-400 rounded w-8 h-8"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() =>
                    dispatch({ type: "RemoveFromCart", payload: item._id })
                  }
                  className="text-red-500 hover:text-red-700 mt-3 sm:mt-0"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-80 bg-white shadow-lg rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-semibold">Order Summary</h2>
            <p className="text-gray-700">Subtotal: Rs. {totalPrice}</p>
            <p className="text-gray-700">Shipping Fee: Rs. {shippingFee}</p>
            <hr />
            <p className="font-bold text-lg">
              Total: Rs. {totalPrice + shippingFee}
            </p>

            <button
              onClick={createOrder}
              className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg"
            >
              Order ({totalItem})
            </button>
            <button
              onClick={() => dispatch({ type: "ClearCart" })}
              className="bg-red-500 hover:bg-red-600 text-white w-full py-3 rounded-lg"
            >
              Clear Cart
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center mt-16 space-y-6">
          <img
            className="w-72 mx-auto"
            src="https://cdni.iconscout.com/illustration/premium/thumb/empty-cart-illustration-download-in-svg-png-gif-file-formats--wishlist-bucket-shopping-state-pack-design-development-illustrations-1800917.png"
            alt="Empty cart"
          />
          <h1 className="text-2xl font-semibold">Your Cart is Empty</h1>
          <NavLink
            to="/menu"
            className="text-blue-600 underline text-lg hover:text-blue-800"
          >
            Shop Now
          </NavLink>
        </div>
      )}
    </div>
  );
}

export default CartPage;
