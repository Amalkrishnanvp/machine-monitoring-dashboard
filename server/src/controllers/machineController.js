import { Machine } from "../models/Machine.js";

// get all machines
export const getMachines = async (req, res) => {
  try {
    const machines = await Machine.find();

    res.status(200).json(machines);
  } catch (error) {
    console.error("Error fetching machines:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch machines",
      error: error.message,
    });
  }
};

// get a single machine details
export const getMachineDetails = async (req, res) => {
  try {
    const { machineId } = req.params;
    console.log(machineId);

    const machineDetail = await Machine.findOne({ id: machineId });
    console.log(machineDetail);

    if (!machineDetail) {
      return res.status(404).json({
        success: false,
        message: "Machine not found",
      });
    }

    res.status(200).json({ success: true, machineDetail });
  } catch (error) {
    console.error("Error fetching single machine details:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch single machine details",
      error: error.message,
    });
  }
};

// update machine status
export const updateMachineStatus = async (req, res) => {
  try {
    const { machineId } = req.params;
    const { status } = req.body;

    const validStatus = ["running", "idle", "fault"];

    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const machine = await Machine.findOne({ id: machineId });

    if (!machine) {
      return res.status(404).json({ message: "Machine not found" });
    }

    machine.status = status;
    machine.lastUpdated = new Date();

    await machine.save();

    res.status(200).json(machine);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
