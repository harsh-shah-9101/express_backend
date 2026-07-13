const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const register = async (req, res) => {
  const { username, password, email, role = "user" } = req.body;

  const isUserExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserExist) {
    return res.status(400).json({
      message: "user already exist",
    });
  }

  const newUser = new userModel({
    username,
    password,
    email,
    role,
  });
  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user created successfully",
    user: newUser,
  });
};
