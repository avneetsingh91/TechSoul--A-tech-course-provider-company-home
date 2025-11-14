const { Schema, model } = require('mongoose');

const contactSchema = new Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
  },
  message: {
    type: String,
    required: [true, "Message is required"],
  }
});

// Create a model from the schema
const Contact = model("Contact", contactSchema);

module.exports = Contact;
