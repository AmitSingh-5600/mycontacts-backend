//@des Register new user
//@route POST /api/users/register
//@access public
const registerUser = (req, res) => {
  res.status(200).json({ message: "Register User" });
};

//@des Login user
//@route POST /api/users/login
//@access public
const loginUser = (req, res) => {
  res.status(200).json({ message: "Login user after checking credentials" });
};

//@des get current user
//@route POST /api/users/
//@access private
const getUser = (req, res) => {
  res.status(200).json({ message: "Get details of the current user" });
};

module.exports = { registerUser, loginUser, getUser };
