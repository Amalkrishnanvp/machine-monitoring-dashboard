const StatusBadge = ({ status }) => {
  const statusColors = {
    running: "bg-green-500",
    idle: "bg-yellow-500",
    fault: "bg-red-500",
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${statusColors[status]}`}
    >
      {status.toUpperCase()}
    </span>
  );
};

export default StatusBadge;
