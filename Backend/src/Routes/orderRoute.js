const express = require("express");
const router = express.Router();
const auth = require("../Middleware/userAuth");
const { createOrder, paymentSuccess } = require("../Controllers/orderController");

router.post("/createOrder", auth, createOrder);
router.get("/paymentSuccess", paymentSuccess); // Must be GET for eSewa redirect

module.exports = router;
