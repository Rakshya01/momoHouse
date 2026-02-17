const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProduct,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require("../Controllers/productController");

const upload = require("../Middleware/Upload");

router.post("/createProduct", upload.single("image"), createProduct);
router.delete("/deleteProduct/:id", deleteProduct);
router.get("/getAllProduct", getProduct);
router.get("/getSingleProduct/:id", getSingleProduct);
router.put("/updateProduct/:id", upload.single("image"), updateProduct);

module.exports = router;
