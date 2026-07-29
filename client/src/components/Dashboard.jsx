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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500 mb-4"></div>
          <h1 className="text-2xl font-semibold text-gray-700">
            Loading Machines...
          </h1>
          <p className="text-gray-400 mt-2">
            Please wait while we fetch the data
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-xl font-semibold text-red-600 mb-2">
            Error Loading Data
          </h1>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => dispatch(fetchMachines())}
            className="mt-6 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header with stats */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                Industrial IoT Dashboard
              </h1>
              <p className="text-gray-500 mt-1">
                Real-time machine monitoring and management
              </p>
            </div>
            <div className="flex items-center gap-3 bg-white rounded-xl shadow-sm px-4 py-2">
              <span className="text-sm text-gray-600">Total Machines:</span>
              <span className="font-bold text-lg text-gray-800">
                {machines.length}
              </span>
              <span className="w-px h-8 bg-gray-300 mx-2"></span>
              <span className="text-sm text-gray-600">Active:</span>
              <span className="font-bold text-lg text-green-600">
                {machines.filter((m) => m.status === "running").length}
              </span>
            </div>
          </div>
        </div>

        <FilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        {/* Results count */}
        <div className="mb-4 flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Showing {filteredMachines.length} of {machines.length} machines
          </p>
          {filteredMachines.length > 0 && (
            <span className="text-xs text-gray-400">
              Last updated: {new Date().toLocaleTimeString()}
            </span>
          )}
        </div>

        {filteredMachines.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="text-6xl mb-4">
              {machines.length === 0 ? "🏭" : "🔍"}
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              {machines.length === 0
                ? "No Machines Available"
                : "No Results Found"}
            </h3>
            <p className="text-gray-500 max-w-md mx-auto">
              {machines.length === 0
                ? "Start by adding your first machine to the system."
                : "Try adjusting your search or filter criteria to find what you're looking for."}
            </p>
            {machines.length > 0 && (searchTerm || statusFilter !== "all") && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                }}
                className="mt-6 px-6 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition duration-200 text-sm font-medium"
              >
                Clear All Filters
              </button>
            )}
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
