import mongoose from "mongoose";

const personalInfoSchema = new mongoose.Schema({
  gender: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  birthdate: { type: Number, required: true },
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true },
  userName: { type: String, required: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now() },
});

export const userModel = mongoose.model("users", userSchema);
