import React from "react";
import {
  Card,
  CardContent,
  Avatar,
  Typography,
  IconButton,
  Button,
} from "@mui/material";
import {
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  Edit,
} from "@mui/icons-material";

const Profile = () => {
  return (
    <div className="min-h-screen text-[#E2E8F0] px-1 md:px-2 py-1 font-[Inter,sans-serif]">
      {/* Breadcrumb */}
      <div className="flex justify-end text-[#64748B] text-sm mb-6">
        <span className="cursor-pointer hover:text-gray-300">Home</span>
        <span className="mx-2">{">"}</span>
        <span className="text-white">Profile</span>
      </div>

      {/* Main Heading */}
      <div className="mb-3">
        <Typography variant="h5" className="font-semibold text-white">
          Profile
        </Typography>
      </div>

      {/* ===== PROFILE CARD ===== */}
      <Card
        sx={{
          backgroundColor: "#0F172A",
          borderRadius: "16px",
          border: "1px solid #1E293B",
          boxShadow: "0px 2px 12px rgba(0,0,0,0.2)",
          color: "#E2E8F0",
          marginBottom: "2rem",
        }}
      >
        <CardContent>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left Section - Avatar + Info */}
            <div className="flex items-center gap-5">
              <Avatar
                alt="Musharof Chowdhury"
                src="https://randomuser.me/api/portraits/men/32.jpg"
                sx={{ width: 80, height: 80 }}
              />
              <div>
                <Typography
                  variant="h6"
                  sx={{ color: "#FFFFFF", fontWeight: 600 }}
                >
                  Musharof Chowdhury
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "#94A3B8",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    marginTop: "4px",
                  }}
                >
                  Team Manager <span>|</span> Arizona, United States
                </Typography>
              </div>
            </div>

            {/* Right Section - Social Icons + Edit */}
            <div className="flex items-center gap-4">
              <IconButton
                sx={{
                  color: "#94A3B8",
                  backgroundColor: "#1E293B",
                  "&:hover": { backgroundColor: "#334155" },
                }}
              >
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  color: "#94A3B8",
                  backgroundColor: "#1E293B",
                  "&:hover": { backgroundColor: "#334155" },
                }}
              >
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  color: "#94A3B8",
                  backgroundColor: "#1E293B",
                  "&:hover": { backgroundColor: "#334155" },
                }}
              >
                <LinkedIn fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  color: "#94A3B8",
                  backgroundColor: "#1E293B",
                  "&:hover": { backgroundColor: "#334155" },
                }}
              >
                <Instagram fontSize="small" />
              </IconButton>
              <Button
                variant="outlined"
                startIcon={<Edit />}
                sx={{
                  color: "#E2E8F0",
                  borderColor: "#1E293B",
                  textTransform: "none",
                  borderRadius: "12px",
                  "&:hover": { borderColor: "#475569", background: "#1E293B" },
                }}
              >
                Edit
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ===== PERSONAL INFORMATION CARD ===== */}
      <Card
        sx={{
          backgroundColor: "#0F172A",
          borderRadius: "16px",
          border: "1px solid #1E293B",
          boxShadow: "0px 2px 12px rgba(0,0,0,0.2)",
          color: "#E2E8F0",
          marginBottom: "2rem",
        }}
      >
        <CardContent>
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#FFFFFF" }}>
              Personal Information
            </Typography>
            <Button
              variant="outlined"
              startIcon={<Edit />}
              sx={{
                color: "#E2E8F0",
                borderColor: "#1E293B",
                textTransform: "none",
                borderRadius: "12px",
                "&:hover": { borderColor: "#475569", background: "#1E293B" },
              }}
            >
              Edit
            </Button>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 text-sm">
            <div>
              <Typography className="text-[#94A3B8] mb-1">
                First Name
              </Typography>
              <Typography className="font-medium text-white">
                Musharof
              </Typography>
            </div>

            <div>
              <Typography className="text-[#94A3B8] mb-1">Last Name</Typography>
              <Typography className="font-medium text-white">
                Chowdhury
              </Typography>
            </div>

            <div>
              <Typography className="text-[#94A3B8] mb-1">
                Email Address
              </Typography>
              <Typography className="font-medium text-white">
                randomuser@pimjo.com
              </Typography>
            </div>

            <div>
              <Typography className="text-[#94A3B8] mb-1">Phone</Typography>
              <Typography className="font-medium text-white">
                +09 363 398 46
              </Typography>
            </div>

            <div className="sm:col-span-2">
              <Typography className="text-[#94A3B8] mb-1">Bio</Typography>
              <Typography className="font-medium text-white leading-relaxed">
                Team Manager
              </Typography>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ===== ADDRESS CARD ===== */}
      <Card
        sx={{
          backgroundColor: "#0F172A",
          borderRadius: "16px",
          border: "1px solid #1E293B",
          boxShadow: "0px 2px 12px rgba(0,0,0,0.2)",
          color: "#E2E8F0",
        }}
      >
        <CardContent>
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <Typography variant="h6" sx={{ fontWeight: 600, color: "#FFFFFF" }}>
              Address
            </Typography>
            <Button
              variant="outlined"
              startIcon={<Edit />}
              sx={{
                color: "#E2E8F0",
                borderColor: "#1E293B",
                textTransform: "none",
                borderRadius: "12px",
                "&:hover": { borderColor: "#475569", background: "#1E293B" },
              }}
            >
              Edit
            </Button>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 text-sm">
            <div>
              <Typography className="text-[#94A3B8] mb-1">Country</Typography>
              <Typography className="font-medium text-white">
                United States
              </Typography>
            </div>

            <div>
              <Typography className="text-[#94A3B8] mb-1">
                City/State
              </Typography>
              <Typography className="font-medium text-white">
                Phoenix, Arizona, United States
              </Typography>
            </div>

            <div>
              <Typography className="text-[#94A3B8] mb-1">
                Postal Code
              </Typography>
              <Typography className="font-medium text-white">
                ERT 2489
              </Typography>
            </div>

            <div>
              <Typography className="text-[#94A3B8] mb-1">TAX ID</Typography>
              <Typography className="font-medium text-white">
                AS4568384
              </Typography>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;
