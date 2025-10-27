import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import matchRoutes from "./routes/match.routes.js";
import { connectDB } from "./config/db.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", matchRoutes);

app.get("/", (_, res) => res.send("Right Fit Matcher API (MongoDB) running ✅"));

const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
  await connectDB();
  console.log(`🚀 Server running on port ${PORT}`);
});
