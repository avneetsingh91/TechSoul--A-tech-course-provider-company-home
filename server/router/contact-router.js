const express = require("express");
const router = express.Router();

// ✅ Destructure the actual function from the exported object
const { contactForm } = require("../controller/contact-controller");

router.route("/contact").post(contactForm);

module.exports = router;
