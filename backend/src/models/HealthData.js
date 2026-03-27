import mongoose from "mongoose";

const healthSchema = new mongoose.Schema({
  patientId: String,
  heartRate: Number,
  oxygen: Number,
  systolic: Number,
  diastolic: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("HealthData", healthSchema);