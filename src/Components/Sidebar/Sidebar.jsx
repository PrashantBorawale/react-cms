import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Collapse,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  AccountCircle,
  Description,
  PhotoLibrary,
  PostAdd,
  Group,
  Home,
  ArrowDropDown,
  ArrowDropUp,
} from "@mui/icons-material";

const Sidebar = ({ isSidebarOpen }) => {
  const [openBlogs, setOpenBlogs] = useState(false);

  const handleBlogsClick = () => {
    setOpenBlogs(!openBlogs);
  };

  return (
    <Drawer
      sx={{
        width: isSidebarOpen ? 240 : 70,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: isSidebarOpen ? 240 : 70,
          backgroundColor: "#1c283d",
          color: "#fff",
          paddingTop: "20px",
          paddingBottom: "20px",
          overflowX: "hidden",
          transition: "width 0.3s ease",
        },
      }}
      variant="permanent"
      anchor="left"
    >
      {/* Logo */}
      <div className="flex justify-center mb-8 mt-6">
        {isSidebarOpen ? (
          <img
            src="/path/to/your/logo.png"
            alt="Logo"
            className="w-32 h-auto"
          />
        ) : (
          <img
            src="/path/to/your/logo.png"
            alt="Logo"
            className="w-10 h-10 rounded-full"
          />
        )}
      </div>

      {/* Sidebar Links */}
      <List>
        {/* Users */}
        <Tooltip title={!isSidebarOpen ? "Users" : ""} placement="right">
          <ListItem button component={Link} to="/dashboard/users">
            <Group sx={{ color: "white", mr: isSidebarOpen ? 2 : 0 }} />
            {isSidebarOpen && <ListItemText primary="Users" />}
          </ListItem>
        </Tooltip>
        <Divider sx={{ backgroundColor: "#444" }} />

        {/* Profile */}
        <Tooltip title={!isSidebarOpen ? "Profile" : ""} placement="right">
          <ListItem button component={Link} to="/dashboard/profile">
            <AccountCircle sx={{ color: "white", mr: isSidebarOpen ? 2 : 0 }} />
            {isSidebarOpen && <ListItemText primary="Profile" />}
          </ListItem>
        </Tooltip>
        <Divider sx={{ backgroundColor: "#444" }} />

        {/* Dashboard */}
        <Tooltip title={!isSidebarOpen ? "Dashboard" : ""} placement="right">
          <ListItem button component={Link} to="/dashboard">
            <Home sx={{ color: "white", mr: isSidebarOpen ? 2 : 0 }} />
            {isSidebarOpen && <ListItemText primary="Dashboard" />}
          </ListItem>
        </Tooltip>
        <Divider sx={{ backgroundColor: "#444" }} />

        {/* Gallery */}
        <Tooltip title={!isSidebarOpen ? "Gallery" : ""} placement="right">
          <ListItem button component={Link} to="/dashboard/gallery">
            <PhotoLibrary sx={{ color: "white", mr: isSidebarOpen ? 2 : 0 }} />
            {isSidebarOpen && <ListItemText primary="Gallery" />}
          </ListItem>
        </Tooltip>
        <Divider sx={{ backgroundColor: "#444" }} />

        {/* Blogs Dropdown */}
        <Tooltip title={!isSidebarOpen ? "Blogs" : ""} placement="right">
          <ListItem button onClick={handleBlogsClick}>
            <Description sx={{ color: "white", mr: isSidebarOpen ? 2 : 0 }} />
            {isSidebarOpen && <ListItemText primary="Blogs" />}
            <IconButton
              size="small"
              sx={{
                color: "white",
                ml: "auto",
                transform: openBlogs ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            >
              {openBlogs ? <ArrowDropUp /> : <ArrowDropDown />}
            </IconButton>
          </ListItem>
        </Tooltip>

        <Collapse in={openBlogs} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <Tooltip title={!isSidebarOpen ? "Posts" : ""} placement="right">
              <ListItem
                button
                component={Link}
                to="/dashboard/blogpost"
                sx={{ pl: isSidebarOpen ? 4 : 2 }}
              >
                <PostAdd sx={{ color: "white", mr: isSidebarOpen ? 2 : 0 }} />
                {isSidebarOpen && <ListItemText primary="Posts" />}
              </ListItem>
            </Tooltip>

            <Tooltip
              title={!isSidebarOpen ? "Deleted Posts" : ""}
              placement="right"
            >
              <ListItem
                button
                component={Link}
                to="/dashboard/deletedposts"
                sx={{ pl: isSidebarOpen ? 4 : 2 }}
              >
                <PostAdd sx={{ color: "white", mr: isSidebarOpen ? 2 : 0 }} />
                {isSidebarOpen && <ListItemText primary="Deleted Posts" />}
              </ListItem>
            </Tooltip>
          </List>
        </Collapse>
      </List>
    </Drawer>
  );
};

export default Sidebar;
