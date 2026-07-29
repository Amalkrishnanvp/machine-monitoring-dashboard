import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/machineapi",
});

export const getMachines = () => API.get("/machines");

export const getMachineDetails = (machineId) =>
  API.get(`/machines/${machineId}`);

export const updateMachineStatus = (machineId, status) =>
  API.patch(`/machines/${machineId}/status`, { status });
