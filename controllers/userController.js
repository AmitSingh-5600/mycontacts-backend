const asyncHandler = require("express-async-handler");
const User = require("../modals/userModal");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

//@des Register new user
//@route POST /api/users/register
//@access public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("ALl fiels are mandatory");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
  });
  res.status(201).json({
    message: "created a new user",
    user: {
      _id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    },
  });
});

//@des Login user
//@route POST /api/users/login
//@access public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("you have to enter both password and email.");
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(401);
    throw new Error("Email or password entered is does not match  ");
  }

  const validated = await bcrypt.compare(password, user.password);

  if (!validated) {
    res.status(401);
    throw new Error("Email or password entered is does not match  ");
  }

  const jsonwebtoken = jwt.sign(
    {
      user: user.name,
      email: user.email,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: "1m",
    },
  );

  res.status(200).json({
    jsonwebtoken,
    message: "Validation for login is succesful",
    token: "This key will hold the jwt web token",
  });
});

//@des get current user
//@route POST /api/users/
//@access private
const getUser = asyncHandler(async (req, res) => {
  res.status(200).json({ message: "Get details of the current user" });
});

module.exports = { registerUser, loginUser, getUser };
