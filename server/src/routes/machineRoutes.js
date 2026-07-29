import express from "express";

import { getMachines } from "../controllers/machineController.js";
import { getMachineDetails } from "../controllers/machineController.js";
import { updateMachineStatus } from "../controllers/machineController.js";

const router = express.Router();

// Api 1
router.get("/machines", getMachines);
// Api 2
router.get("/machines/:machineId", getMachineDetails);
// Api 3
router.patch("/machines/:machineId/status", updateMachineStatus);

export default router;
