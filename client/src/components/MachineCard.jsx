import { useDispatch } from "react-redux";
import { acknowledgeFault } from "../features/machines/machineSlice";
import StatusBadge from "./StatusBadge";

const MachineCard = ({ machine, onSelect }) => {
  const dispatch = useDispatch();

  const handleAcknowledgeFault = (e) => {
    e.stopPropagation();
    dispatch(acknowledgeFault(machine.id));
  };

  return (
    <div
      onClick={() => onSelect(machine)}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-200 p-5 cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-1"
    >
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-semibold text-gray-800 truncate group-hover:text-blue-600 transition">
            {machine.name}
          </h2>
          <p className="text-xs text-gray-400 font-mono mt-0.5">{machine.id}</p>
        </div>

        <StatusBadge status={machine.status} />
      </div>

      <div className="mt-4 space-y-2.5 text-sm">
        <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
          <span className="text-gray-500">🌡️ Temperature</span>
          <span className="font-medium text-gray-700">
            {machine.temperature}°C
          </span>
        </div>

        <div className="flex justify-between items-center py-1.5 border-b border-gray-50">
          <span className="text-gray-500">📈 Vibration</span>
          <span className="font-medium text-gray-700">{machine.vibration}</span>
        </div>

        <div className="pt-2 text-xs text-gray-400">
          <span>Last Updated</span>
          <br />
          <span className="font-medium text-gray-500">
            {new Date(machine.lastUpdated).toLocaleString()}
          </span>
        </div>
      </div>

      {machine.status === "fault" && (
        <button
          className="w-full mt-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white py-2.5 rounded-xl text-sm font-medium transition duration-200 shadow-sm hover:shadow"
          onClick={handleAcknowledgeFault}
        >
          ⚠️ Acknowledge Fault
        </button>
      )}
    </div>
  );
};

export default MachineCard;
