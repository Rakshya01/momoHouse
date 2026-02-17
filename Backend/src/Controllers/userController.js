const UserModel = require("../Model/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const register = async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password || !phone) {
    return res
      .status(400)
      .json({ success: false, status: 400, msg: "all fieds are required" });
  }
  try {
    const response = await UserModel.findOne({ email });
    if (response) {
      return res
        .status(400)
        .json({ success: false, status: 400, msg: "user already exist" });
    }

    const hashPassword = await bcrypt.hash(password, 10);
    console.log(hashPassword);

    const newUser = await new UserModel({
      name,
      email,
      password: hashPassword,
      phone,
    });
    const user = await newUser.save();
    console.log(user);
    res.status(201).json({
      success: true,
      status: 201,
      msg: "user register successfully",
      user: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      status: 500,
      msg: "server error while register",
    });
  }
};

//login ko lagi
const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ success: false, status: 400, msg: "all fieds are required" });
  }
  try {
    let user = await UserModel.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, status: 404, msg: "user nor found" });
    }

    let isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
      return res
        .status(400)
        .json({ success: false, status: 400, msg: "invalid credentials" });
    }

    let token = await jwt.sign(
      { id: user._id, role: user.role },
      "sdhdfgshdgfhsdgfkhsgdkf",
      { expiresIn: "7d" }
    );

    console.log(token);

    res.cookie("token", token, { httpOnly: true }).status(200).json({
      success: true,
      status: 200,
      msg: "login successful",
      user: user,
      token: token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status: 500,
      msg: `server error${error}`,
    });
  }
};

const getUser = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      status: 200,
      msg: "User found",
      user: req.userInfo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      status: 500,
      msg: "Server error",
    });
  }
}

const getAllUsers = async (req, res) => {
  try {
    const users = await UserModel.find().select("-password");
    res.status(200).json({
      success: true,
      status: 200,
      msg: "All users fetched",
      users,
    });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Server error while fetching users" });
  }
};


// DELETE user - Only admin can do this
const deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({ success: false, msg: "User not found" });
    }

    await UserModel.findByIdAndDelete(id);
    res.status(200).json({ success: true, msg: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Error deleting user" });
  }
};


//logout
const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
    });
    res.status(200).json({ success: true, msg: "Logout successful" });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Logout failed" });
  }
};


module.exports = {
  register,
  login,
  getUser,
  logout,
  deleteUser,
  getAllUsers,
};
