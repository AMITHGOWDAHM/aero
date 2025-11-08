import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

// POST contact data
router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ success: true, message: "Form submitted successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error submitting form." });
  }
});

export default router;
