import React, { useState } from "react";
import { IconButton, Chip, Tooltip, Pagination, Button } from "@mui/material";
import { Star, StarBorder, Edit, Delete, Add } from "@mui/icons-material";
import CreatePost from "./CreatePost";

const initialPosts = [
  {
    id: 1,
    title: "Getting Started with React 19: New Features and Improvements",
    description:
      "React 19 introduces several exciting new features that will revolutionize how we build user interfaces...",
    author: "John Doe",
    category: "Technology",
    views: 1250,
    date: "2024-12-15",
    tags: ["React", "JavaScript", "Frontend"],
    status: "Published",
    image:
      "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&auto=format",
    favorite: true,
  },
  {
    id: 2,
    title: "The Future of Web Design: Trends to Watch in 2025",
    description:
      "As we approach 2025, web design continues to evolve with new technologies and user expectations...",
    author: "Sarah Johnson",
    category: "Design",
    views: 890,
    date: "2024-12-10",
    tags: ["Web Design", "UI/UX", "Trends"],
    status: "Published",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&auto=format",
    favorite: false,
  },
  {
    id: 3,
    title: "Building Scalable Applications with Modern Architecture",
    description:
      "Learn how to design and implement scalable applications using microservices, cloud-native technologies...",
    author: "Michael Chen",
    category: "Architecture",
    views: 0,
    date: "2024-12-05",
    tags: ["Architecture"],
    status: "Draft",
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981d?w=800&auto=format",
    favorite: false,
  },
];

const PostList = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const postsPerPage = 5;

  // 🔹 Handle Create button
  const handleOpenCreate = () => {
    setEditingPost(null);
    setOpenModal(true);
  };

  // 🔹 Handle Edit button
  const handleOpenEdit = (post) => {
    setEditingPost(post);
    setOpenModal(true);
  };

  // 🔹 Save new or updated post
  const handleSavePost = (formData) => {
    if (editingPost) {
      // Update existing post
      setPosts((prev) =>
        prev.map((p) => (p.id === editingPost.id ? { ...p, ...formData } : p))
      );
    } else {
      // Create new post
      const newPost = {
        ...formData,
        id: posts.length + 1,
        author: "Admin",
        date: new Date().toISOString().split("T")[0],
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format",
        views: 0,
        favorite: false,
      };
      setPosts((prev) => [newPost, ...prev]);
    }
  };

  // 🔹 Filter posts
  const filteredPosts = posts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  const pageCount = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (page - 1) * postsPerPage;
  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  const handleChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a] text-gray-200">
      {/* Main content area */}
      <div className="flex-1 flex flex-col">
        <div className="px-2 py-2 overflow-y-auto w-full">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold">Posts</h1>

            <div className="flex items-center gap-3">
              <select className="bg-[#1e293b] text-gray-200 border border-gray-600 rounded-md px-3 py-1">
                <option>All Status</option>
                <option>Published</option>
                <option>Draft</option>
              </select>

              <Button
                variant="contained"
                startIcon={<Add />}
                sx={{
                  backgroundColor: "#2563eb",
                  textTransform: "none",
                  fontWeight: 500,
                  "&:hover": { backgroundColor: "#1e40af" },
                }}
                onClick={handleOpenCreate}
              >
                Create Post
              </Button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Search posts..."
              className="w-full p-3 rounded-md bg-[#0D1117] border border-gray-700 text-gray-200 focus:outline-none focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Posts Section */}
          <div className="flex flex-col gap-6 w-full">
            {currentPosts.length > 0 ? (
              currentPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-[#1e293b] rounded-lg p-5 flex flex-col md:flex-row gap-6 shadow-md hover:shadow-lg transition-all duration-200 w-full"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full md:w-60 h-36 object-cover rounded-md"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h2 className="text-lg font-semibold text-white hover:text-blue-400">
                          {post.title}
                        </h2>
                        <div className="flex items-center space-x-1">
                          <Tooltip title="Favorite">
                            <IconButton size="small" color="warning">
                              {post.favorite ? <Star /> : <StarBorder />}
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit">
                            <IconButton
                              size="small"
                              color="primary"
                              onClick={() => handleOpenEdit(post)}
                            >
                              <Edit />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton size="small" color="error">
                              <Delete />
                            </IconButton>
                          </Tooltip>
                        </div>
                      </div>

                      <p className="text-sm text-gray-400 mt-2 leading-snug">
                        {post.description}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        by <span className="text-gray-300">{post.author}</span>{" "}
                        • {post.category} • {post.views} views • {post.date}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center mt-3 gap-2">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded bg-green-600/20 text-green-400`}
                      >
                        {post.status}
                      </span>
                      {post.tags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          className="!text-xs !bg-[#334155] !text-gray-300"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-400 py-10">No posts found.</p>
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-10 pb-10">
            <Pagination
              count={pageCount}
              page={page}
              onChange={handleChange}
              color="primary"
              variant="outlined"
              shape="rounded"
              sx={{
                "& .MuiPaginationItem-root": {
                  color: "#e2e8f0",
                },
                "& .MuiPaginationItem-root.Mui-selected": {
                  backgroundColor: "#2563eb",
                  color: "#fff",
                },
              }}
            />
          </div>
        </div>
      </div>

      {/* Create / Edit Post Modal */}
      <CreatePost
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSave={handleSavePost}
        postData={editingPost}
      />
    </div>
  );
};

export default PostList;
