import mongoose from "mongoose";

const machineSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  status: {
    type: String,
    enum: ["running", "idle", "fault"],
    required: true,
    default: "idle",
  },
  temperature: {
    type: Number,
    required: true,
    min: 0,
  },
  vibration: {
    type: Number,
    required: true,
    min: 0,
  },
  lastUpdated: {
    type: Date,
    required: true,
    default: Date.now,
  },
});

export const Machine = mongoose.model("Machine", machineSchema);
