const FilterBar = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
      {/* Search */}
      <input
        type="text"
        placeholder="Search by machine name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full md:w-80 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Status Filter */}
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-full md:w-52 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
      >
        <option value="all">All Machines</option>
        <option value="running">Running</option>
        <option value="idle">Idle</option>
        <option value="fault">Fault</option>
      </select>
    </div>
  );
};

export default FilterBar;
