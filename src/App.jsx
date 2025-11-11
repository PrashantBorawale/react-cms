import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Main from "./Components/Home/Main";
import Profile from "./Components/Sidebar/Profile";
import PostList from "./Components/Sidebar/PostList";
import Users from "./Components/Sidebar/Users";
import DeletedPost from "./Components/Sidebar/DeletedPost";
import Gallery from "./Components/Sidebar/Gallery";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected layout */}
        <Route path="/dashboard" element={<Main />}>
          <Route index element={<h1>Welcome to Dashboard</h1>} />
          <Route path="users" element={<Users />} /> {/* ✅ Added */}
          <Route path="profile" element={<Profile />} />
          <Route path="gallery" element={<Gallery/>} />
          <Route path="blogpost" element={<PostList />} />
          <Route path="deletedposts" element={<DeletedPost />} />
        </Route>

        <Route path="*" element={<h1>404 Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
