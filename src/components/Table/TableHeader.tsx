import React from "react";

// Props for the TableHeader component
interface TableHeaderProps {
  allSelected: boolean; // whether all rows on the current page are selected
  onSelectAll: (checked: boolean) => void; // callback to handle "select all" checkbox
}

const TableHeader: React.FC<TableHeaderProps> = ({ allSelected, onSelectAll }) => {
  return (
    <thead>
      <tr>
        {/* "Select All" checkbox */}
        <th>
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => onSelectAll(e.target.checked)}
          />
        </th>

        {/* Column headers */}
        <th>Name</th>
        <th>Email</th>
        <th>Role</th>
        <th>Actions</th>
      </tr>
    </thead>
  );
};

export default TableHeader;
