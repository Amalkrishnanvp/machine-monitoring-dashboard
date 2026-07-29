import { useDispatch, useSelector } from "react-redux";
import { acknowledgeFault } from "../features/machines/machineSlice";

const MachineDetail = ({ machine, onClose }) => {
  const dispatch = useDispatch();
  const { selectedMachine, loading } = useSelector((state) => state.machines);

  if (!machine) return null;

  // Use the latest data from Redux if available, otherwise use the prop
  const displayMachine = selectedMachine || machine;

  const handleAcknowledgeFault = () => {
    dispatch(acknowledgeFault(displayMachine.id));
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-md p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold">{displayMachine.name}</h2>

          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200 cursor-pointer text-xl"
          >
            &times;
          </button>
        </div>

        {/* Details */}
        {loading ? (
          <div className="text-center py-8">Loading details...</div>
        ) : (
          <div className="space-y-3 text-gray-700">
            <div className="flex justify-between">
              <span className="font-semibold">Machine ID</span>
              <span>{displayMachine.id}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">Status</span>

              <span
                className={`px-2 py-1 rounded text-white text-sm ${
                  displayMachine.status === "running"
                    ? "bg-green-500"
                    : displayMachine.status === "idle"
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
              >
                {displayMachine.status}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">Temperature</span>
              <span>{displayMachine.temperature}°C</span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">Vibration</span>
              <span>{displayMachine.vibration}</span>
            </div>

            <div className="flex justify-between">
              <span className="font-semibold">Last Updated</span>
              <span className="text-right">
                {new Date(displayMachine.lastUpdated).toLocaleString()}
              </span>
            </div>
          </div>
        )}

        {displayMachine.status === "fault" && (
          <button
            onClick={handleAcknowledgeFault}
            disabled={loading}
            className="mt-6 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg transition cursor-pointer disabled:opacity-50"
          >
            {loading ? "Updating..." : "Acknowledge Fault (Set to Idle)"}
          </button>
        )}
      </div>
    </div>
  );
};

export default MachineDetail;
