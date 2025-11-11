import React, { useState } from "react";
import { Button, Tooltip, Pagination } from "@mui/material";
import { Restore, DeleteForever } from "@mui/icons-material";

const DeletedPost = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const postsPerPage = 2;

  const deletedPosts = [
    {
      id: 1,
      title: "Outdated Framework Comparison",
      description:
        "This post compared outdated frameworks and is no longer relevant.",
      author: "John Doe",
      category: "Technology",
      published: "2024-10-15",
      deleted: "2024-12-01",
      tags: ["Frameworks", "Comparison"],
    },
    {
      id: 2,
      title: "Legacy System Migration Guide",
      description: "A guide for migrating legacy systems that became obsolete.",
      author: "Sarah Johnson",
      category: "Systems",
      published: "2024-09-20",
      deleted: "2024-11-15",
      tags: ["Legacy", "Migration"],
    },
    {
      id: 3,
      title: "Deprecated Library Analysis",
      description: "A deep dive into deprecated JavaScript libraries.",
      author: "Michael Chen",
      category: "Development",
      published: "2024-08-25",
      deleted: "2024-11-01",
      tags: ["JavaScript", "Deprecated"],
    },
    {
      id: 4,
      title: "Old Security Protocols",
      description:
        "An overview of security protocols no longer in use in modern systems.",
      author: "Emily Rodriguez",
      category: "Security",
      published: "2024-07-10",
      deleted: "2024-10-20",
      tags: ["Security", "Encryption"],
    },
    {
      id: 5,
      title: "Retired Design Trends 2023",
      description: "A summary of UI trends that faded by 2023.",
      author: "David Wilson",
      category: "Design",
      published: "2024-06-12",
      deleted: "2024-09-30",
      tags: ["UI", "Trends"],
    },
  ];

  // Filter posts
  const filteredPosts = deletedPosts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination
  const startIndex = (page - 1) * postsPerPage;
  const endIndex = startIndex + postsPerPage;
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  // Handlers for Restore/Delete
  const handleRestore = (title) => {
    alert(`✅ Restored post: ${title}`);
  };

  const handleDelete = (title) => {
    alert(`🗑️ Permanently deleted post: ${title}`);
  };

  return (
    <div className="min-h-screen flex text-white">
      {/* Main Content */}
      <div className="flex-1">
        <div className="pt-2 px-2">
          <div>
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-2xl font-semibold">Deleted Posts</h2>
                <p className="text-gray-400 text-sm">
                  Manage your deleted posts – restore or permanently delete them
                </p>
              </div>
            </div>

            {/* Search */}
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search deleted posts..."
                className="w-full p-3 rounded-md bg-[#0D1117] border border-gray-700 text-gray-200 focus:outline-none focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Deleted Posts List */}
            <div className="space-y-4">
              {paginatedPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-[#1E1E2F] border border-red-700 p-5 rounded-lg shadow-sm"
                >
                  {/* Title + Buttons in Same Row */}
                  <div className="flex flex-wrap justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold">{post.title}</h3>
                    <div className="flex space-x-3 gap-3">
                      <Tooltip title="Restore this post">
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<Restore />}
                          sx={{
                            backgroundColor: "#374151",
                            "&:hover": { backgroundColor: "#4B5563" },
                            textTransform: "none",
                          }}
                          onClick={() => handleRestore(post.title)}
                        >
                          Restore
                        </Button>
                      </Tooltip>
                      <Tooltip title="Permanently delete this post">
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<DeleteForever />}
                          sx={{
                            backgroundColor: "#DC2626",
                            "&:hover": { backgroundColor: "#B91C1C" },
                            textTransform: "none",
                          }}
                          onClick={() => handleDelete(post.title)}
                        >
                          Delete Forever
                        </Button>
                      </Tooltip>
                    </div>
                  </div>

                  {/* Post Description */}
                  <p className="text-gray-300 text-sm mb-2">
                    {post.description}
                  </p>

                  {/* Metadata */}
                  <p className="text-sm text-gray-400 mb-3">
                    by <span className="text-gray-200">{post.author}</span> •{" "}
                    <span>{post.category}</span> • Published:{" "}
                    <span>{post.published}</span> •{" "}
                    <span className="text-red-400">
                      Deleted: {post.deleted}
                    </span>
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="bg-[#2D3748] text-gray-200 text-xs px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              {filteredPosts.length === 0 && (
                <p className="text-center text-gray-400 py-4">
                  No deleted posts found.
                </p>
              )}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-6">
              <Pagination
                count={Math.ceil(filteredPosts.length / postsPerPage)}
                page={page}
                onChange={(e, value) => setPage(value)}
                color="primary"
                sx={{
                  "& .MuiPaginationItem-root": {
                    color: "#ffffff",
                  },
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeletedPost;
