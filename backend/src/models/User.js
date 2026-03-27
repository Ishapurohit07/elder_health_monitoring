import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["care_manager", "parent", "child"],
    required: true
  }
});

export default mongoose.model("User", userSchema);