import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

app.listen(5000, () => {
  console.log("CLIENT_ID:", process.env.CLIENT_ID);
  console.log("Server running on http://localhost:5000");
});