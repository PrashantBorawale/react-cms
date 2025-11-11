import React from "react";
import { TextField, Button, Checkbox, FormControlLabel } from "@mui/material";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="flex h-screen bg-gradient-to-r from-blue-600 to-indigo-600">
      {/* Left Section */}
      <div className="w-1/2 flex flex-col justify-center px-16 text-white bg-[#0f1b2b]">
        <h1 className="text-5xl font-bold mb-6">Welcome to Dashboard</h1>
        <p className="text-lg text-gray-300 mb-8">
          Dashboard helps developers to build organized and well-coded
          dashboards full of beautiful and rich modules.
        </p>
      </div>

      {/* Right Section */}
      <div className="w-2/3 flex flex-col justify-center items-center bg-[#141e30]">
        <div className="bg-[#1c283d] p-10 rounded-lg shadow-lg w-full max-w-md">
          <div className="flex items-center justify-center mb-6">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
              M
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-white text-center mb-2">
            Register
          </h2>
          <p className="text-gray-400 text-sm text-center mb-6">
            Your Admin Dashboard
          </p>

          {/* Form Inputs */}
          <div className="space-y-4 mb-4">
            <div className="mb-4">
              <TextField
                label="Name"
                variant="outlined"
                fullWidth
                required
                InputLabelProps={{ style: { color: "#9ca3af" } }}
                InputProps={{
                  style: {
                    color: "white",
                    backgroundColor: "#1e293b",
                    borderRadius: "8px",
                    border: "1px solid #9ca3af",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                    borderColor: "#ffffff",
                  },
                }}
              />
            </div>
            <div className="mb-4">
              <TextField
                label="Email Address"
                variant="outlined"
                fullWidth
                required
                InputLabelProps={{ style: { color: "#9ca3af" } }}
                InputProps={{
                  style: {
                    color: "white",
                    backgroundColor: "#1e293b",
                    borderRadius: "8px",
                    border: "1px solid #9ca3af",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                    borderColor: "#ffffff",
                  },
                }}
              />
            </div>
            <div className="mb-4">
              <TextField
                label="Password"
                variant="outlined"
                type="password"
                fullWidth
                required
                InputLabelProps={{ style: { color: "#9ca3af" } }}
                InputProps={{
                  style: {
                    color: "white",
                    backgroundColor: "#1e293b",
                    borderRadius: "8px",
                    border: "1px solid #9ca3af",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                    borderColor: "#ffffff",
                  },
                }}
              />
            </div>
          </div>

          {/* Remember / Terms */}
          <div className="flex justify-between items-center text-sm mb-6">
            <FormControlLabel
              control={<Checkbox sx={{ color: "white" }} />}
              label={
                <span className="text-gray-400">I agree to the Terms</span>
              }
            />
          </div>

          {/* Register Button */}
          <Button
            variant="contained"
            fullWidth
            sx={{
              backgroundColor: "#00A3FF",
              borderRadius: "9999px",
              py: 1.5,
              fontWeight: "bold",
              "&:hover": { backgroundColor: "#0090e0" },
            }}
          >
            Register
          </Button>

          {/* Sign In Link */}
          <div className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 hover:text-blue-800">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
