import React from "react";
import { Card, CardContent, Typography, Avatar, Button } from "@mui/material";
import { Description, PersonAdd, Comment, Favorite } from "@mui/icons-material";

const Dashboard = () => {
  const userName = "Jane!";

  return (
    <div
      className="min-h-screen px-4 md:px-10 py-6 font-[Inter,sans-serif]"
      style={{ backgroundColor: "#0F172A", color: "#E2E8F0" }}
    >
      {/* ===== HEADER ===== */}
      <div className="mb-8">
        <Typography
          variant="h4"
          sx={{
            fontWeight: 600,
            fontSize: "1.9rem",
            color: "#FFFFFF",
          }}
        >
          Welcome back, {userName} 👋
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: "#94A3B8",
            marginTop: "8px",
            fontSize: "1rem",
          }}
        >
          Here’s what’s happening with your dashboard today.
        </Typography>
      </div>

      {/* ===== STATS CARDS ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {/* Total Posts */}
        <Card
          sx={{
            backgroundColor: "#2563EB",
            borderRadius: "16px",
            color: "white",
            boxShadow: "0px 2px 10px rgba(37,99,235,0.4)",
          }}
        >
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <Typography sx={{ fontSize: "1rem", fontWeight: 500 }}>
                  Total Posts
                </Typography>
                <Typography
                  sx={{ fontSize: "2rem", fontWeight: 700, marginTop: "4px" }}
                >
                  1,234
                </Typography>
                <Typography sx={{ color: "#E0E7FF", fontSize: "0.875rem" }}>
                  +20.1% from last month
                </Typography>
              </div>
              <div
                className="p-3 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <Description sx={{ fontSize: 32, color: "#BFDBFE" }} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* New Users */}
        <Card
          sx={{
            backgroundColor: "#10B981",
            borderRadius: "16px",
            color: "white",
            boxShadow: "0px 2px 10px rgba(16,185,129,0.4)",
          }}
        >
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <Typography sx={{ fontSize: "1rem", fontWeight: 500 }}>
                  New Users
                </Typography>
                <Typography
                  sx={{ fontSize: "2rem", fontWeight: 700, marginTop: "4px" }}
                >
                  256
                </Typography>
                <Typography sx={{ color: "#D1FAE5", fontSize: "0.875rem" }}>
                  +180.1% from last month
                </Typography>
              </div>
              <div
                className="p-3 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <PersonAdd sx={{ fontSize: 32, color: "#ECFDF5" }} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comments */}
        <Card
          sx={{
            backgroundColor: "#8B5CF6",
            borderRadius: "16px",
            color: "white",
            boxShadow: "0px 2px 10px rgba(139,92,246,0.4)",
          }}
        >
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <Typography sx={{ fontSize: "1rem", fontWeight: 500 }}>
                  Comments
                </Typography>
                <Typography
                  sx={{ fontSize: "2rem", fontWeight: 700, marginTop: "4px" }}
                >
                  5,890
                </Typography>
                <Typography sx={{ color: "#EDE9FE", fontSize: "0.875rem" }}>
                  +19% from last month
                </Typography>
              </div>
              <div
                className="p-3 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <Comment sx={{ fontSize: 32, color: "#F3E8FF" }} />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Likes */}
        <Card
          sx={{
            backgroundColor: "#F97316",
            borderRadius: "16px",
            color: "white",
            boxShadow: "0px 2px 10px rgba(249,115,22,0.4)",
          }}
        >
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <Typography sx={{ fontSize: "1rem", fontWeight: 500 }}>
                  Likes
                </Typography>
                <Typography
                  sx={{ fontSize: "2rem", fontWeight: 700, marginTop: "4px" }}
                >
                  12.5k
                </Typography>
                <Typography sx={{ color: "#FFEDD5", fontSize: "0.875rem" }}>
                  +5% from last month
                </Typography>
              </div>
              <div
                className="p-3 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.15)" }}
              >
                <Favorite sx={{ fontSize: 32, color: "#FFF7ED" }} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* ===== BOTTOM SECTION ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card
          sx={{
            backgroundColor: "#1E293B",
            borderRadius: "16px",
            color: "#E2E8F0",
            border: "1px solid #334155",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, marginBottom: "10px", color: "#FFFFFF" }}
            >
              Recent Activity
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#94A3B8", marginBottom: "20px" }}
            >
              An overview of recent activities in the CMS.
            </Typography>

            <div className="flex items-start gap-4">
              <Avatar
                alt="User"
                src="https://randomuser.me/api/portraits/men/45.jpg"
                sx={{ width: 55, height: 55 }}
              />
              <div className="flex flex-col gap-1">
                <Typography sx={{ fontWeight: 500, color: "#FFFFFF" }}>
                  John Doe commented on{" "}
                  <span style={{ color: "#60A5FA" }}>'React is Awesome'</span>
                </Typography>
                <Typography
                  sx={{
                    backgroundColor: "rgba(15,23,42,0.8)",
                    borderRadius: "8px",
                    padding: "6px 10px",
                    fontStyle: "italic",
                    color: "#E2E8F0",
                  }}
                >
                  "This is a great article! Thanks for sharing."
                </Typography>
              </div>
              <Typography
                sx={{
                  color: "#94A3B8",
                  marginLeft: "auto",
                  whiteSpace: "nowrap",
                  fontSize: "0.8rem",
                }}
              >
                2 min ago
              </Typography>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card
          sx={{
            backgroundColor: "#1E293B",
            borderRadius: "16px",
            color: "#E2E8F0",
            border: "1px solid #334155",
            boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, marginBottom: "10px", color: "#FFFFFF" }}
            >
              Quick Actions
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: "#94A3B8", marginBottom: "20px" }}
            >
              Common tasks you might want to perform.
            </Typography>

            <div className="flex flex-wrap gap-4">
              <Button
                variant="contained"
                startIcon={<Description />}
                sx={{
                  backgroundColor: "#2563EB",
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: "bold",
                  padding: "10px 22px",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#1E40AF",
                  },
                }}
              >
                New Post
              </Button>

              <Button
                variant="contained"
                startIcon={<PersonAdd />}
                sx={{
                  backgroundColor: "#10B981",
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: "bold",
                  padding: "10px 22px",
                  color: "#fff",
                  "&:hover": {
                    backgroundColor: "#059669",
                  },
                }}
              >
                Add User
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
