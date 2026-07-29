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
      className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl cursor-pointer transition"
    >
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-lg font-semibold">{machine.name}</h2>
          <p className="text-xs text-gray-500">{machine.id}</p>
        </div>

        <StatusBadge status={machine.status} />
      </div>

      <div className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span>🌡️ Temperature</span>
          <span className="font-medium">{machine.temperature}°C</span>
        </div>

        <div className="flex justify-between">
          <span>📈 Vibration</span>
          <span className="font-medium">{machine.vibration}</span>
        </div>

        <div className="pt-2 border-t text-xs text-gray-500">
          Last Updated
          <br />
          {new Date(machine.lastUpdated).toLocaleString()}
        </div>
      </div>

      {machine.status === "fault" && (
        <button
          className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg text-sm font-medium transition"
          onClick={handleAcknowledgeFault}
        >
          Acknowledge Fault (Set to Idle)
        </button>
      )}
    </div>
  );
};

export default MachineCard;
