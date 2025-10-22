import React, { useState } from "react";
import type { User, UserRole } from "../../types/User";
import { FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

// Props for a single row in the table
interface TableRowProps {
  user: User;
  isSelected: boolean;
  onSelect: (id: string, checked: boolean) => void;
  onEdit: (id: string, updatedUser: User) => void;
  onDelete: (id: string) => void;
}

const TableRow: React.FC<TableRowProps> = ({
  user,
  isSelected,
  onSelect,
  onEdit,
  onDelete,
}) => {
  // Track if the row is in edit mode
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Editable copy of the user for temporary changes
  const [editedUser, setEditedUser] = useState<User>({ ...user });

  // Validate and save changes
  const handleSave = (): void => {
    const namePattern = /^[A-Za-z\s]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!namePattern.test(editedUser.name.trim())) {
      alert("Please enter a valid name (letters only).");
      return;
    }

    if (!emailPattern.test(editedUser.email.trim())) {
      alert("Please enter a valid email address.");
      return;
    }

    onEdit(user.id, editedUser);
    setIsEditing(false);
  };

  return (
    <tr>
      {/* Row selection checkbox */}
      <td>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={(e) => onSelect(user.id, e.target.checked)}
        />
      </td>

      {/* Name field */}
      <td>
        {isEditing ? (
          <input
            type="text"
            value={editedUser.name}
            onChange={(e) =>
              setEditedUser({ ...editedUser, name: e.target.value })
            }
            placeholder="Enter name"
            pattern="[A-Za-z\s]+"
            title="Only letters allowed"
            required
          />
        ) : (
          user.name
        )}
      </td>

      {/* Email field */}
      <td>
        {isEditing ? (
          <input
            type="email"
            value={editedUser.email}
            onChange={(e) =>
              setEditedUser({ ...editedUser, email: e.target.value })
            }
            placeholder="Enter email"
            required
          />
        ) : (
          user.email
        )}
      </td>

      {/* Role field */}
      <td>
        {isEditing ? (
          <select
            value={editedUser.role}
            onChange={(e) =>
              setEditedUser({
                ...editedUser,
                role: e.target.value as UserRole,
              })
            }
          >
            <option value="member">Member</option>
            <option value="admin">Admin</option>
          </select>
        ) : (
          <span className={`role-badge ${user.role}`}>{user.role}</span>
        )}
      </td>

      {/* Action buttons */}
      <td className="actions">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="save-btn"
              title="Save changes"
            >
              <FaSave />
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="cancel-btn"
              title="Cancel editing"
            >
              <FaTimes />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="edit-btn"
              title="Edit user"
            >
              <FaEdit />
            </button>
            <button
              onClick={() => onDelete(user.id)}
              className="delete-btn"
              title="Delete user"
            >
              <FaTrash />
            </button>
          </>
        )}
      </td>
    </tr>
  );
};

export default TableRow;
