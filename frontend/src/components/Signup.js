import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "../App.css";

function Auth() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const validateFields = () => {

    if (!email || !password) {
      toast.error("Please fill required fields");
      return false;
    }

    return true;
  };

  // LOGIN
  const login = async () => {

    if (!validateFields()) return;

    try {
      
      console.log(email, password);
      const res = await API.post("/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.tokens.AccessToken);

      toast.success("Login successful");

      navigate("/home");

    } catch (err) {

      console.log(err);

      const errorType = err.response?.data?.error;

      if (errorType === "UserNotConfirmedException") {

        toast.warning("Please confirm OTP first");
        navigate("/confirm");

      } else {

        toast.error("Invalid email or password");

      }

    }

  };

  // SIGNUP
  const signup = async () => {

    if (!validateFields()) return;

    try {

      await API.post("/signup", {
        email,
        password
      });

      toast.success("Signup successful. OTP sent to email");

      navigate("/confirm");

    } catch (err) {

      console.log(err);

      const errorType = err.response?.data?.error;

      if (errorType === "UsernameExistsException") {

        toast.warning("User already exists. Please login.");

      } else {

        toast.error(err.response?.data?.message || "Signup failed");

      }

    }

  };

  const clearFields = () => {

    setEmail("");
    setPassword("");

    toast.info("Fields cleared");

  };

  const googleLogin = () => {

    window.location.href =
      "https://ap-south-1jj7zi4obp.auth.ap-south-1.amazoncognito.com/login?response_type=code&client_id=4773bh2p5lra8qalk0of8n1096&redirect_uri=http://localhost:3000";

  };

  return (

    <div className="auth-wrapper">

      <ToastContainer position="top-center" />

      <div className="auth-card">

        <h2>Welcome</h2>

        <input
          type="email"
          placeholder="Email"
          autoComplete="off"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          autoComplete="new-password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <div className="button-row">

          <button onClick={signup}>
            Signup
          </button>

          <button onClick={login}>
            Continue (Login)
          </button>

          <button onClick={clearFields}>
            Clear
          </button>

        </div>

        <button
          className="forgot-btn"
          onClick={()=>navigate("/forgot")}
        >
          Forgot Password
        </button>

        <button
          className="google-btn"
          onClick={googleLogin}
        >
          Login with Google
        </button>

      </div>

    </div>

  );

}

export default Auth;