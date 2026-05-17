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
  const contact = await Contacts.findById(req.params.id);

  if (!contact) {
    res.status(400); //  Corrected syntax
    throw new Error("There exists no contact with your passed id");
  }

  res.status(200).json(contact);
});

//@des Create new contact
//@route POST /api/contacts
//@access public
const createContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are mandatory!");
  }

  const newContact = await Contacts.create({
    name,
    email,
    phone,
  });

  res
    .status(201)
    .json({ message: "new Contact created", createdContact: newContact });
});

//@des Update specific contact
//@route PUT /api/contacts/:id
//@access public
const updateContact = asyncHandler(async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    res.status(400);
    throw new Error("All fields are mandatory!");
  }

  const contact = await Contacts.findById(req.params.id);

  if (!contact) {
    res.status(400); //  Fixed! Changed from res.json(400) to res.status(400)
    throw new Error(
      "The id that has been mentioned is not a contact id , so cant update something that is not present",
    );
  }

  const updatedContact = await Contacts.findByIdAndUpdate(
    req.params.id,
    { name, email, phone },
    { new: true },
  );

  res.status(200).json({
    message: `update specific contact ${req.params.id}`,
    updatedContact,
  });
});

//@des Delete specific contact
//@route DELETE /api/contacts/:id
//@access public
const deleteContact = asyncHandler(async (req, res) => {
  const contact = await Contacts.findById(req.params.id);

  if (!contact) {
    res.status(400); //  Corrected syntax
    throw new Error(
      "The id that has been mentioned is not a contact id , so cant delete something that is not present",
    );
  }

  const deletedContact = await Contacts.findByIdAndDelete(req.params.id);

  res.status(200).json({
    message: `delete specific contacts ${req.params.id}`,
    deletedContact,
  });
});

module.exports = {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
};
