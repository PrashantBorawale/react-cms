import React, { useState, useEffect } from "react";
import {
  Modal,
  Box,
  TextField,
  Button,
  Typography,
  FormControlLabel,
  Checkbox,
  MenuItem,
} from "@mui/material";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "90%",
  maxWidth: 1000,
  maxHeight: "90vh",
  overflowY: "auto",
  bgcolor: "#0f172a",
  borderRadius: "12px",
  boxShadow: 24,
  p: 4,
  color: "#e2e8f0",
  scrollbarWidth: "none", // Firefox
  msOverflowStyle: "none", // IE/Edge
};

const initialFormData = {
  title: "",
  content: "",
  category: "",
  tags: "",
  status: "Draft",
  featured: false,
  metaDescription: "",
  seoKeywords: "",
  imageUrl: "",
};

const CreatePost = ({ open, onClose, onSave, postData }) => {
  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (open) {
      if (postData) {
        setFormData(postData);
      } else {
        setFormData(initialFormData);
      }
    }
  }, [open, postData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = () => {
    onSave(formData);
    onClose();
    setFormData(initialFormData);
  };

  const handleClose = () => {
    onClose();
    setFormData(initialFormData);
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={modalStyle} className="text-gray-200 no-scrollbar">
        <style>
          {`
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .no-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}
        </style>

        {/* Header */}
        <div className="mb-5">
          <Typography
            variant="h6"
            className="text-white font-semibold mb-5 text-center tracking-wide"
          >
            {postData ? "Update Post" : "Create New Post"}
          </Typography>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Left side - Title, Content, SEO */}
          <div className="md:col-span-2 space-y-6">
            {/* Title */}
            <div className="bg-[#1e293b] p-4 rounded-lg">
              <Typography variant="subtitle2" className="text-gray-400 mb-2">
                Post Title
              </Typography>
              <TextField
                name="title"
                fullWidth
                variant="outlined"
                placeholder="Enter post title"
                value={formData.title}
                onChange={handleChange}
                InputProps={{ style: { color: "#e2e8f0", height: 45 } }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#475569" },
                    "&:hover fieldset": { borderColor: "#2563eb" },
                  },
                }}
              />
            </div>

            {/* Content */}
            <div className="bg-[#1e293b] p-4 rounded-lg">
              <Typography variant="subtitle2" className="text-gray-400 mb-2">
                Content
              </Typography>
              <TextField
                name="content"
                fullWidth
                multiline
                rows={8}
                placeholder="Write your post content..."
                value={formData.content}
                onChange={handleChange}
                InputProps={{ style: { color: "#e2e8f0" } }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "#475569" },
                    "&:hover fieldset": { borderColor: "#2563eb" },
                  },
                }}
              />
            </div>

            {/* SEO & Meta */}
            <div className="bg-[#1e293b] p-5 rounded-lg">
              <Typography
                variant="subtitle1"
                className="text-white mb-4 font-medium"
              >
                SEO & Meta
              </Typography>
              <div className="space-y-5">
                <div>
                  <TextField
                    name="metaDescription"
                    label="Meta Description"
                    placeholder="Brief description for search engines..."
                    value={formData.metaDescription}
                    onChange={handleChange}
                    fullWidth
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: 45,
                        color: "#e2e8f0",
                        "& fieldset": { borderColor: "#475569" },
                        "&:hover fieldset": { borderColor: "#2563eb" },
                      },
                      "& .MuiInputLabel-root": { color: "#94a3b8" },
                    }}
                  />
                </div>
                <TextField
                  name="seoKeywords"
                  label="SEO Keywords"
                  placeholder="keyword1, keyword2, keyword3..."
                  value={formData.seoKeywords}
                  onChange={handleChange}
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 45,
                      color: "#e2e8f0",
                      "& fieldset": { borderColor: "#475569" },
                      "&:hover fieldset": { borderColor: "#2563eb" },
                    },
                    "& .MuiInputLabel-root": { color: "#94a3b8" },
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right side - Settings */}
          <div className="space-y-6">
            {/* Publish Settings */}
            <div className="bg-[#1e293b] p-5 rounded-lg">
              <Typography
                variant="subtitle1"
                className="text-white mb-4 font-medium"
              >
                Publish Settings
              </Typography>
              <TextField
                select
                name="status"
                label="Status"
                value={formData.status}
                onChange={handleChange}
                fullWidth
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    height: 45,
                    color: "#e2e8f0",
                    "& fieldset": { borderColor: "#475569" },
                    "&:hover fieldset": { borderColor: "#2563eb" },
                  },
                  "& .MuiInputLabel-root": { color: "#94a3b8" },
                }}
              >
                <MenuItem value="Draft">Draft</MenuItem>
                <MenuItem value="Published">Published</MenuItem>
              </TextField>
              <FormControlLabel
                control={
                  <Checkbox
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    sx={{
                      color: "#94a3b8",
                      "&.Mui-checked": { color: "#2563eb" },
                    }}
                  />
                }
                label="Featured Post"
              />
            </div>

            {/* Categories & Tags */}
            <div className="bg-[#1e293b] p-5 rounded-lg">
              <Typography
                variant="subtitle1"
                className="text-white mb-4 font-medium"
              >
                Categories & Tags
              </Typography>
              <div className="space-y-5">
                <div>
                  <TextField
                    name="category"
                    label="Category"
                    placeholder="e.g., Technology, Design..."
                    value={formData.category}
                    onChange={handleChange}
                    fullWidth
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        height: 45,
                        color: "#e2e8f0",
                        "& fieldset": { borderColor: "#475569" },
                        "&:hover fieldset": { borderColor: "#2563eb" },
                      },
                      "& .MuiInputLabel-root": { color: "#94a3b8" },
                    }}
                  />
                </div>
                <TextField
                  name="tags"
                  label="Tags"
                  placeholder="tag1, tag2, tag3..."
                  value={formData.tags}
                  onChange={handleChange}
                  fullWidth
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      height: 45,
                      color: "#e2e8f0",
                      "& fieldset": { borderColor: "#475569" },
                      "&:hover fieldset": { borderColor: "#2563eb" },
                    },
                    "& .MuiInputLabel-root": { color: "#94a3b8" },
                  }}
                />
              </div>
            </div>

            {/* Featured Image */}
            <div className="bg-[#1e293b] p-5 rounded-lg">
              <Typography
                variant="subtitle1"
                className="text-white mb-4 font-medium"
              >
                Featured Image
              </Typography>
              <TextField
                name="imageUrl"
                label="Image URL"
                placeholder="https://example.com/image.jpg"
                value={formData.imageUrl}
                onChange={handleChange}
                fullWidth
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: 45,
                    color: "#e2e8f0",
                    "& fieldset": { borderColor: "#475569" },
                    "&:hover fieldset": { borderColor: "#2563eb" },
                  },
                  "& .MuiInputLabel-root": { color: "#94a3b8" },
                }}
              />
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-4 text-center mt-4 text-gray-400 text-sm hover:border-blue-500 cursor-pointer transition">
                Drag & drop an image here, or click below
                <Button
                  variant="contained"
                  size="small"
                  sx={{
                    mt: 1.5,
                    ml: 1,
                    px: 2.5,
                    py: 0.5,
                    fontSize: "0.8rem",
                    borderRadius: "8px",
                    backgroundColor: "#334155",
                    color: "#e2e8f0",
                    textTransform: "none",
                    "&:hover": { backgroundColor: "#2563eb" },
                  }}
                  component="label"
                >
                  Choose File
                  <input type="file" hidden />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end mt-10 gap-3">
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#2563eb",
              textTransform: "none",
              px: 4,
              "&:hover": { backgroundColor: "#1e40af" },
            }}
            onClick={handleSubmit}
          >
            {postData ? "Update Post" : "Create Post"}
          </Button>
          <Button
            variant="outlined"
            onClick={handleClose}
            sx={{
              color: "#94a3b8",
              borderColor: "#475569",
              textTransform: "none",
              px: 4,
              "&:hover": { borderColor: "#2563eb", color: "#2563eb" },
            }}
          >
            Cancel
          </Button>
        </div>
      </Box>
    </Modal>
  );
};

export default CreatePost;
