const Product = require("../Model/productModel");

// Create Product
const createProduct = async (req, res) => {
  const { name, description, price, cuisine } = req.body;
  const image = req.file?.filename;

  if (!name || !description || !price || !image || !cuisine) {
    return res.status(400).json({
      error: "All fields (image, name, description, price, cuisine) are required.",
    });
  }

  try {
    let response = await new Product({ name, description, price, image, cuisine });
    response = await response.save();

    res.status(201).json({
      success: true,
      status: 201,
      msg: "Product created successfully",
      product: response,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Get All Products
const getProduct = async (req, res) => {
  try {
    const response = await Product.find({});
    if (!response || response.length === 0) {
      return res.status(404).json({
        success: false,
        status: 404,
        msg: "No products found",
      });
    }

    res.status(200).json({
      success: true,
      status: 200,
      msg: "Products retrieved successfully",
      products: response,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({
      success: false,
      status: 500,
      msg: "Server error while fetching products",
    });
  }
};

// Get Single Product
const getSingleProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        success: false,
        status: 404,
        msg: "Product not found",
      });
    }
    res.status(200).json({
      success: true,
      status: 200,
      msg: "Product retrieved successfully",
      product: product,
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({
      success: false,
      status: 500,
      msg: "Server error while fetching product",
    });
  }
};

// Update Product
const updateProduct = async (req, res) => {
  const { id } = req.params;
  const image = req.file ? req.file.filename : null;
  const { name, description, price, cuisine } = req.body;

  if (!name || !description || !price || !cuisine || !id) {
    return res.status(400).json({
      error: "All fields (name, description, price, cuisine) are required.",
    });
  }

  const updateFields = {
    name,
    description,
    price,
    cuisine,
  };

  if (image) {
    updateFields.image = image;
  }

  try {
    const response = await Product.findByIdAndUpdate(
      id,
      updateFields,
      { new: true }
    );

    res.status(200).json({
      success: true,
      status: 200,
      msg: "Product updated successfully",
      product: response,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({
      success: false,
      status: 500,
      msg: "Server error while updating product",
    });
  }
};

// Delete Product
const deleteProduct = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(404).json({
      success: false,
      status: 404,
      msg: "No product ID provided",
    });
  }

  try {
    const response = await Product.findByIdAndDelete(id);
    res.status(200).json({
      success: true,
      status: 200,
      msg: "Product deleted successfully",
      product: response,
    });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({
      success: false,
      status: 500,
      msg: "Server error while deleting product",
    });
  }
};

module.exports = {
  createProduct,
  getProduct,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
