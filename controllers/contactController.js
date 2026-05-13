const asyncHandler = require("express-async-handler");

//@des Get all contacts
//@route GET /api/contacts
//@access public
const getContacts = asyncHandler(async (req, res) => {
  res.json({ message: "Get all contacts" });
});

//@des Get specific contact
//@route GET /api/contacts/:id
//@access public
const getContact = asyncHandler(async (req, res) => {
  res.json({ message: `Get specific contact ${req.params.id}` });
});

//@des Create new contact
//@route POST /api/contacts
//@access public
const createContact = asyncHandler(async (req, res) => {
  console.log("The body for of the Request is", req.body);
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are mendatory!");
  }
  res.json({ message: "create new contact" });
});

//@des Update specific contact
//@route PUT /api/contacts/:id
//@access public
const updateContact = asyncHandler(async (req, res) => {
  res.json({ message: `update specific contact ${req.params.id}` });
});

//@des Delete specific contact
//@route DELETE /api/contacts/:id
//@access public
const deleteContact = asyncHandler(async (req, res) => {
  res.json({ message: `delete specific contacts ${req.params.id}` });
});

module.exports = {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
};
