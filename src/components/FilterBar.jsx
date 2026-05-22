import React from "react";

const FilterBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search title, project, assignee..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full border p-3 rounded-lg"
    />
  );
};

export default FilterBar;