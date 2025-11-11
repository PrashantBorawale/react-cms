import React, { useState } from "react";
import { IconButton, TextField, Button, Popover, Divider } from "@mui/material";
import {
  Menu,
  Search,
  Brightness4,
  Brightness7,
  Notifications,
  MailOutline,
  AccountCircle,
} from "@mui/icons-material";

const Navbar = ({ onMenuClick }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle("dark-mode", !isDarkMode);
  };

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const handleLogout = () => {
    console.log("User logged out");
  };

  return (
    <div className="flex items-center justify-between p-4 bg-[#1c283d] text-white">
      {/* Menu toggle for small screens */}
      <IconButton className="lg:hidden" color="inherit" onClick={onMenuClick}>
        <Menu />
      </IconButton>

      {/* Search */}
      <div className="flex flex-1 justify-center">
        <TextField
          variant="outlined"
          placeholder="Search..."
          size="small"
          className="bg-[#2e3a47] rounded-lg"
          InputProps={{
            startAdornment: <Search sx={{ color: "white" }} />,
            style: { color: "white" },
          }}
          sx={{ maxWidth: 400, width: "100%" }}
        />
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-6">
        <IconButton onClick={toggleDarkMode}>
          {isDarkMode ? (
            <Brightness4 sx={{ color: "white" }} />
          ) : (
            <Brightness7 sx={{ color: "white" }} />
          )}
        </IconButton>
        <IconButton>
          <MailOutline sx={{ color: "white" }} />
        </IconButton>
        <IconButton>
          <Notifications sx={{ color: "white" }} />
        </IconButton>
        <IconButton onClick={handleProfileClick}>
          <AccountCircle sx={{ fontSize: 36, color: "white" }} />
        </IconButton>
      </div>

      {/* Popover Menu */}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        transformOrigin={{ vertical: "top", horizontal: "center" }}
        sx={{
          "& .MuiPopover-paper": {
            backgroundColor: "#2e3a47",
            color: "white",
            borderRadius: "8px",
            padding: "16px",
          },
        }}
      >
        <div className="text-center">
          <h3 className="font-semibold">John Doe</h3>
          <p className="text-sm text-gray-400">Admin</p>
          <p className="text-sm text-gray-400 mb-2">john.doe@example.com</p>
          <Divider sx={{ my: 1, borderColor: "#555" }} />
          <Button
            fullWidth
            variant="contained"
            color="error"
            sx={{ borderRadius: "9999px" }}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </div>
      </Popover>
    </div>
  );
};

export default Navbar;
