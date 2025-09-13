import mongoose from "mongoose";

const DataSchema = new mongoose.Schema({
  task: { type: String, required: true },
  isDone: { type: Boolean, required: true, default: false },
  createdAt: { type: Date, default: Date.now() },
});

export const dataModel = mongoose.model("users", DataSchema);
