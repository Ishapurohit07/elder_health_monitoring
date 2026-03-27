import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  patientId: String,
  message: String,
  level: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Alert", alertSchema);