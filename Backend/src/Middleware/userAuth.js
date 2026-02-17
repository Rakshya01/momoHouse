const jwt = require("jsonwebtoken");
const User = require("../Model/userModel");

const auth = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res
        .status(401)
        .json({ success: false, status: 401, msg: "Token not provided" });
    }

    const verifyToken = jwt.verify(token, "sdhdfgshdgfhsdgfkhsgdkf");
    const userInfo = await User.findById(verifyToken.id);

    if (!userInfo) {
      return res
        .status(404)
        .json({ success: false, status: 404, msg: "User not found" });
    }

    req.userInfo = userInfo;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      status: 500,
      msg: `Server error: ${error.message}`,
    });
  }
};

module.exports = auth;
