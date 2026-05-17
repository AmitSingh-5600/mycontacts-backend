const asyncHandler = require("express-async-handler");
const Contacts = require("../modals/contactModal");

//@des Get all contacts
//@route GET /api/contacts
//@access public
const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contacts.find();

  res.status(200).json(contacts);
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
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are mendatory!");
  }

  const newContact = await Contacts.create({
    name,
    email,
    phone,
  });

  res.json({ message: "new Contact created", createdContact: newContact });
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
