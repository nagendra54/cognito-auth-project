import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "../App.css";

function ResetPassword() {

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  const resetPassword = async () => {

    if (!email || !otp || !newPassword) {

      toast.error("Please fill all fields");
      return;

    }

    try {

      await API.post("/reset-password", {
        email,
        otp,
        newPassword
      });

      toast.success("Password reset successful");

      setTimeout(()=>{
        navigate("/");
      },1500);

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message || "Reset failed"
      );

    }

  };

  return (

    <div className="auth-wrapper">

      <ToastContainer position="top-center" />

      <div className="auth-card">

        <button
          className="back-btn"
          onClick={()=>navigate("/")}
        >
          ← Back
        </button>

        <h2>Reset Password</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          placeholder="OTP"
          value={otp}
          onChange={(e)=>setOtp(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e)=>setNewPassword(e.target.value)}
        />

        <button
          className="primary-btn"
          onClick={resetPassword}
        >
          Reset Password
        </button>

        <button
          className="secondary-btn"
          onClick={()=>navigate("/")}
        >
          Back to Login
        </button>

      </div>

    </div>

  );

}

export default ResetPassword;