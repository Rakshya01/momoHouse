const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  product: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
      },
      quantity: {
        type: Number,
        default: 1,
      },
    },
  ],

  productStatus: {
    type: String,
    enum: ["COMPLETE", "CANCELED", "PENDING"],
    default: "PENDING",
  },
});
const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
