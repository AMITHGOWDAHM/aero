import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: String,
    phone: { type: String, required: true },
    email: String,
    state: String,
    city: String,
    pincode: String,
    product: String,
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
