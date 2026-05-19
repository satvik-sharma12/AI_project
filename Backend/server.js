// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import interviewRouter from "./routes/interview.js";
import userRouter from "./routes/user.js";
import { clerkAuth } from "./middleware/clerkAuth.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/interview", interviewRouter);

// Protected user routes (uses Clerk middleware)
app.use("/api/user", clerkAuth(), userRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Backend running on port", PORT);
});