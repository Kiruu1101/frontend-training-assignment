// Define possible user roles as a type union (works like enum)
export type UserRole = "admin" | "member";

// Define the structure of a User object
export interface User {
  id: string;        // Unique identifier for each user
  name: string;      // Full name of the user
  email: string;     // Email address of the user
  role: UserRole;    // Role assigned to the user (enum-like)
}
