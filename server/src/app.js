import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import machineRoutes from "./routes/machineRoutes.js";

const app = express();

app.use(
  cors({
    credentials: true, // Important for cookies
  })
);

app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => res.json({ message: "Hello from backend" }));

app.use("/machineapi", machineRoutes);

export default app;
