import mongoose from "mongoose";
import dotenv from "dotenv";
import { Machine } from "./src/models/Machine.js";

dotenv.config();

const machines = [
  {
    id: "M-101",
    name: "CNC Lathe 1",
    status: "running",
    temperature: 68,
    vibration: 2.1,
    lastUpdated: new Date("2026-07-23T09:00:00Z"),
  },
  {
    id: "M-102",
    name: "Hydraulic Press",
    status: "fault",
    temperature: 92,
    vibration: 6.8,
    lastUpdated: new Date("2026-07-23T09:01:00Z"),
  },
  {
    id: "M-103",
    name: "Conveyor Belt A",
    status: "idle",
    temperature: 40,
    vibration: 0.3,
    lastUpdated: new Date("2026-07-23T09:02:00Z"),
  },
  {
    id: "M-104",
    name: "Welding Robot",
    status: "running",
    temperature: 75,
    vibration: 3.4,
    lastUpdated: new Date("2026-07-23T09:03:00Z"),
  },
];

// add data to database
const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Machine.deleteMany();
    console.log("Existing machines deleted");

    await Machine.insertMany(machines);
    console.log("Machines seeded successfully");
  } catch (error) {
    console.error(error);
  }
};

seedDatabase();
