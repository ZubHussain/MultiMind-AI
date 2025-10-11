import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import {connectDB} from "./config/db.js";
import aiRoute from "./routes/aiRoute.js";
import authRoute from "./routes/authRoute.js"

dotenv.config();

const app = express();


app.use(cors({
  origin: [
  "http://localhost:5173",
  "https://multimind-ai-1-frontend.onrender.com"
  ],
  credentials: true,               
}));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use('/ai',aiRoute)
app.use('/auth',authRoute)

const PORT = process.env.PORT

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  connectDB();
});
