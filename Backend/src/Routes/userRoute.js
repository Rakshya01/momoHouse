const express = require("express");
const router = express.Router();
const auth= require("../Middleware/userAuth")
const { register,login ,getUser,logout} = require("../Controllers/userController");



router.post("/register", register);

router.post("/login", login);
router.get("/getuser", auth,getUser);
router.post("/logout", logout);


module.exports = router;
