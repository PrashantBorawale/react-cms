import React, { useState } from "react";
import { Button, Avatar, Tooltip, IconButton } from "@mui/material";
import { Edit, Delete, Visibility } from "@mui/icons-material";

const Users = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      role: "Admin",
      status: "Active",
      joinDate: "2024-01-15",
      lastLogin: "2024-12-20",
      img: "/avatars/a1.png",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.johnson@example.com",
      role: "Editor",
      status: "Active",
      joinDate: "2024-02-20",
      lastLogin: "2024-12-19",
      img: "/avatars/a2.png",
    },
    {
      id: 3,
      name: "Michael Chen",
      email: "michael.chen@example.com",
      role: "Author",
      status: "Active",
      joinDate: "2024-03-10",
      lastLogin: "2024-12-18",
      img: "/avatars/a3.png",
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      email: "emily.rodriguez@example.com",
      role: "Author",
      status: "Inactive",
      joinDate: "2024-04-05",
      lastLogin: "2024-12-10",
      img: "/avatars/a4.png",
    },
    {
      id: 5,
      name: "David Wilson",
      email: "david.wilson@example.com",
      role: "Moderator",
      status: "Active",
      joinDate: "2024-05-12",
      lastLogin: "2024-12-20",
      img: "/avatars/a5.png",
    },
  ];

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex text-white">
      {/* Main Content */}
      <div className="flex-1">
        {/* Page Content */}
        <div className="pt-2 px-2">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-semibold">Users</h2>
              <p className="text-gray-400 text-sm">
                Manage your users and their permissions
              </p>
            </div>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#3B82F6",
                "&:hover": { backgroundColor: "#2563EB" },
                textTransform: "none",
              }}
            >
              + Add User
            </Button>
          </div>

          {/* Search Input */}
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search users..."
              className="w-full p-3 rounded-md bg-[#0D1117] border border-gray-700 text-gray-200 focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-400 border-b border-gray-700">
                  <th className="py-3 px-4">USER</th>
                  <th className="py-3 px-4">ROLE</th>
                  <th className="py-3 px-4">STATUS</th>
                  <th className="py-3 px-4">JOIN DATE</th>
                  <th className="py-3 px-4">LAST LOGIN</th>
                  <th className="py-3 px-4 text-center">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-800 hover:bg-[#1E2631] transition"
                  >
                    <td className="py-3 px-4 flex items-center space-x-3">
                      <Avatar src={user.img} alt={user.name} />
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-gray-400">{user.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-blue-600 text-xs px-3 py-1 rounded-full">
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          user.status === "Active"
                            ? "bg-green-600"
                            : "bg-red-600"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-300">{user.joinDate}</td>
                    <td className="py-3 px-4 text-gray-300">
                      {user.lastLogin}
                    </td>
                    <td className="py-3 px-4 flex justify-center space-x-2">
                      <Tooltip title="View">
                        <IconButton size="small" sx={{ color: "#60A5FA" }}>
                          <Visibility fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Edit">
                        <IconButton size="small" sx={{ color: "#FACC15" }}>
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton size="small" sx={{ color: "#F87171" }}>
                          <Delete fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredUsers.length === 0 && (
              <p className="text-center text-gray-400 py-4">No users found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
