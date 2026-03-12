import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "../App.css";

function ForgotPassword() {

  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const sendOtp = async () => {

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {

      await API.post("/forgot-password", { email });

      toast.success("OTP sent to your email");

      setTimeout(() => {
        navigate("/reset");
      }, 1500);

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message || "Failed to send OTP"
      );

    }

  };

  return (

    <div className="auth-wrapper">

      <ToastContainer position="top-center" />

      <div className="auth-card">

        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back
        </button>

        <h2>Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <button
          className="primary-btn"
          onClick={sendOtp}
        >
          Send OTP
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

export default ForgotPassword;