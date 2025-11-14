const Contact = require("../models/contact-model");

const contactForm = async (req, res) => {
    try {
        const response = req.body;
        console.log("Received data:", response);  
        
        await Contact.create(response);
        return res.status(200).json({ msg: "Message sent successfully" });
    } catch (error) {
        console.error("Error in contactForm:", error);
        return res.status(500).json({ msg: "Message is not delivered" });
    }
};

module.exports = { contactForm };
