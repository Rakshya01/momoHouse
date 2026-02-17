const Order = require("../Model/orderModel");

// Create Order Controller
const createOrder = async (req, res) => {
  // Debug logs to verify middleware and request data
  console.log("User in createOrder:", req.userInfo);
  console.log("Request body:", req.body);

  // Extract user ID from authenticated user info
  const userId = req.userInfo?._id;
  const { product } = req.body;

  // Validate inputs
  if (!userId || !product || !Array.isArray(product)) {
    return res.status(400).json({
      success: false,
      msg: "All fields are required and product must be an array",
    });
  }

  try {
    // Format order data as per schema
    const orderData = {
      userId,
      product: product.map((p) => ({
        productId: p._id,
        quantity: p.quantity || 1,
      })),
    };

    // Create new order in database
    const newOrder = await Order.create(orderData);

    // Calculate total price for response
    const totalPrice = product.reduce(
      (sum, p) => sum + p.price * (p.quantity || 1),
      0
    );

    // Respond with success message and order details
    res.status(200).json({
      success: true,
      msg: "Order placed successfully",
      orderId: newOrder._id,
      totalPrice,
    });
  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ success: false, msg: "Server error" });
  }
};

// Payment Success Callback Controller
const paymentSuccess = async (req, res) => {
  try {
    // Decode and parse payment response data from query param
    const paymentresponse = JSON.parse(atob(req.query.data));
    const orderId = paymentresponse.transaction_uuid;
    const paymentStatus = paymentresponse.status || "Completed";

    // Update order status in DB based on payment result
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { productStatus: paymentStatus.toUpperCase() },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(400).json({ success: false, msg: "Order not found" });
    }

    // Redirect to frontend success page with order ID
    res.redirect(`http://localhost:5173/success?orderId=${updatedOrder._id}`);
  } catch (error) {
    console.error("Payment Success Error:", error);
    res.status(500).json({ success: false, msg: "Error processing payment" });
  }
};

module.exports = { createOrder, paymentSuccess };
