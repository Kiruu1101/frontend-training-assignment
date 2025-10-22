import React, { useEffect, useState } from "react";
import type { User } from "../../types/User";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import Pagination from "./Pagination";
import "../../components/Table/Table.css";
import SearchBar from "../SearchBar";

const Table: React.FC = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const rowsPerPage = 10;

  useEffect(() => {
    fetch(
      "https://excelerate-profile-dev.s3.ap-south-1.amazonaws.com/1681980949109_users.json"
    )
      .then((response) => response.json())
      .then((data: User[]) => setAllUsers(data))
      .catch((error) => console.error("Error fetching users:", error));
  }, []);

  const filteredUsers = allUsers.filter((user) =>
    Object.values(user).some((fieldValue) =>
      String(fieldValue)?.toLowerCase()?.includes(searchQuery?.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredUsers?.length / rowsPerPage);
  const currentPageUsers = filteredUsers?.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handleSelectUser = (userId: string, isSelected: boolean) => {
    if (isSelected) {
      setSelectedUserIds([...selectedUserIds, userId]);
    } else {
      setSelectedUserIds(selectedUserIds.filter((id) => id !== userId));
    }
  };

  const handleSelectAllUsersOnPage = (isSelected: boolean) => {
    const userIdsOnCurrentPage = currentPageUsers?.map((user) => user.id) ?? [];
    if (isSelected) {
      setSelectedUserIds([...new Set([...selectedUserIds, ...userIdsOnCurrentPage])]);
    } else {
      setSelectedUserIds(selectedUserIds.filter((id) => !userIdsOnCurrentPage.includes(id)));
    }
  };

  const handleDeleteUser = (userId: string) => {
    setAllUsers(allUsers.filter((user) => user.id !== userId));
    setSelectedUserIds(selectedUserIds.filter((id) => id !== userId));
  };

  const handleEditUser = (userId: string, updatedUser: User) => {
    setAllUsers(allUsers.map((user) => (user.id === userId ? updatedUser : user)));
  };

  const handleDeleteSelectedUsers = () => {
    setAllUsers(allUsers.filter((user) => !selectedUserIds.includes(user.id)));
    setSelectedUserIds([]);
  };

  return (
    <div className="table-container">
      {/* Search bar */}
      <div className="search-bar-container">
        <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      </div>

      {/* Main table */}
      {currentPageUsers && currentPageUsers.length > 0 ? (
        <>
          <table>
            <TableHeader
              allSelected={
                currentPageUsers?.length > 0 &&
                currentPageUsers?.every((user) => selectedUserIds.includes(user.id))
              }
              onSelectAll={handleSelectAllUsersOnPage}
            />
            <tbody>
              {currentPageUsers?.map((user) => (
                <TableRow
                  key={user.id}
                  user={user}
                  isSelected={selectedUserIds.includes(user.id)}
                  onSelect={handleSelectUser}
                  onEdit={handleEditUser}
                  onDelete={handleDeleteUser}
                />
              ))}
            </tbody>
          </table>

          {/* Footer: bulk delete and pagination */}
          <div className="table-footer">
            <button
              className="delete-selected-btn"
              onClick={handleDeleteSelectedUsers}
              disabled={selectedUserIds?.length === 0}
            >
              Delete Selected
            </button>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages ?? 1}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </>
      ) : (
        <div
          style={{
            padding: "20px",
            textAlign: "center",
            fontSize: "1rem",
            color: "#555",
          }}
        >
          No users found.
        </div>
      )}
    </div>
  );
};

export default Table;
