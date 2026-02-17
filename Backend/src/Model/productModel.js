const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, 
    trim: true,
  },
  price: {
    type: Number,
    required: true, 
  },
  description: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    default: '',
  },
  quantity: {
    type: Number,
    default: 1,
  },
  cuisine: {
    type: String,
    required: true,
    enum: ['chicken', 'veg', 'buff'],
  },
});

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
