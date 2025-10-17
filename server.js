
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import routes from "./routes/index.js";
import errorMiddleware from "./middlewares/error.middleware.js";


// Create uploads/sections folder if missing
// const sectionsUploadDir = path.join(process.cwd(), "uploads", "sections");
// if (!fs.existsSync(sectionsUploadDir)) fs.mkdirSync(sectionsUploadDir, { recursive: true });


// Create necessary upload directories if they don't exist
const uploadsDir = path.join(process.cwd(), "uploads");   // exist earlier
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const resumesUploadDir = path.join(uploadsDir, "resumes");
if (!fs.existsSync(resumesUploadDir)) fs.mkdirSync(resumesUploadDir);

const sectionsUploadDir = path.join(uploadsDir, "sections");
if (!fs.existsSync(sectionsUploadDir)) fs.mkdirSync(sectionsUploadDir, { recursive: true });


dotenv.config();
const app = express();

app.use(cors({ origin: "http://localhost:3000" ,credentials: true})); 

app.use('/uploads', express.static('uploads'));

app.use(express.json());
app.use("/api", routes);

app.use(errorMiddleware);

connectDB();

// default route
app.get("/", (req, res) => {
  res.send("Welcome to MotuCab API");
})

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});


