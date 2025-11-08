import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import multer from "multer";
import path from "path";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// ====== MongoDB Connection ======
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ====== Multer Setup (for file uploads) ======
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Make sure "uploads" folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// ====== Distributor Schema ======
const distributorSchema = new mongoose.Schema({
  country: String,
  city: String,
  models: [String],
  companyName: String,
  website: String,
  businessType: String,
  turnover: String,
  name: String,
  jobTitle: String,
  email: String,
  phone: String,
  brands: String,
  message: String,
  file: String,
  createdAt: { type: Date, default: Date.now },
});

const Distributor = mongoose.model("Distributor", distributorSchema);

// ====== Email Setup ======
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.OWNER_EMAIL,      // Your Gmail
    pass: process.env.OWNER_EMAIL_PASS, // App Password
  },
});

// ====== Route: Distributor Form Submission ======
app.post("/api/distributor", upload.single("file"), async (req, res) => {
  try {
    // Extract form data
    const formData = req.body;
    if (req.file) formData.file = req.file.filename;

    // Save to MongoDB
    const newDistributor = new Distributor(formData);
    await newDistributor.save();

    // Send notification email to you
    const mailOptions = {
      from: `"Hawk Aero Distributor" <${process.env.OWNER_EMAIL}>`,
      to: process.env.OWNER_EMAIL,
      subject: `New Distributor / Dealer Application from ${formData.name}`,
      html: `
        <h2>New Distributor Application</h2>
        <p><b>Name:</b> ${formData.name}</p>
        <p><b>Company:</b> ${formData.companyName}</p>
        <p><b>City:</b> ${formData.city}</p>
        <p><b>Country:</b> ${formData.country}</p>
        <p><b>Email:</b> ${formData.email}</p>
        <p><b>Phone:</b> ${formData.phone}</p>
        <p><b>Business Type:</b> ${formData.businessType}</p>
        <p><b>Turnover:</b> ${formData.turnover}</p>
        <p><b>Brands Represented:</b> ${formData.brands}</p>
        <p><b>Message:</b> ${formData.message}</p>
        <p><b>Drone Models:</b> ${formData.models || "N/A"}</p>
        ${
          req.file
            ? `<p><b>Attachment:</b> ${req.file.originalname}</p>`
            : "<p>No file uploaded.</p>"
        }
        <br/>
        <p>📬 This lead came from the Hawk Aero Distributor / Dealer Application Form.</p>
        <p><i>Submitted on ${new Date().toLocaleString()}</i></p>
      `,
    };

    await transporter.sendMail(mailOptions);

    console.log("✅ Distributor email sent and saved in DB");
    res.status(201).json({ success: true, message: "Application submitted successfully!" });
  } catch (error) {
    console.error("❌ Distributor form error:", error);
    res.status(500).json({ success: false, message: "Server error!" });
  }
});

// ====== Start Server ======
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
