// Shubham

import dotenv from "dotenv";


import express from "express";

import connectDB from "./config/db.js";
import routes from "./routes/index.js";  
import errorMiddleware from "./middlewares/error.middleware.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use("/api", routes);
app.use(errorMiddleware);

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
