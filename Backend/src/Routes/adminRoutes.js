const express = require("express");
const router = express.Router();
const auth = require("../Middleware/userAuth")
const { getAllUsers, deleteUser } = require("../Controllers/userController")

router.get("/getAllUsers", auth, getAllUsers);
router.delete("/delete/:id", auth, deleteUser);

module.exports = router;
