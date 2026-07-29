import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMachines,
  fetchMachineDetails,
  clearSelectedMachine,
} from "../features/machines/machineSlice";

import MachineDetail from "./MachineDetail";
import FilterBar from "./FilterBar";
import MachineCard from "./MachineCard";

const Dashboard = () => {
  const dispatch = useDispatch();

  const { machines, selectedMachine, loading, error } = useSelector(
    (state) => state.machines
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [localSelectedMachine, setLocalSelectedMachine] = useState(null);

  useEffect(() => {
    dispatch(fetchMachines());
  }, [dispatch]);

  const filteredMachines = machines.filter((machine) => {
    const matchesSearch = machine.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || machine.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleSelectMachine = (machine) => {
    setLocalSelectedMachine(machine);
    dispatch(fetchMachineDetails(machine.id));
  };

  const handleCloseDetail = () => {
    setLocalSelectedMachine(null);
    dispatch(clearSelectedMachine());
  };

  // Show loading initially
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-2xl font-semibold">Loading Machines...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h1 className="text-xl text-red-600">{error}</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          Industrial IoT Machine Dashboard
        </h1>

        <FilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        {filteredMachines.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-md">
            <p className="text-gray-500">
              {machines.length === 0
                ? "No machines available."
                : "No machines match your filters."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredMachines.map((machine) => (
              <MachineCard
                key={machine.id}
                machine={machine}
                onSelect={handleSelectMachine}
              />
            ))}
          </div>
        )}
      </div>
      <MachineDetail
        machine={localSelectedMachine || selectedMachine}
        onClose={handleCloseDetail}
      />
    </div>
  );
};

export default Dashboard;
