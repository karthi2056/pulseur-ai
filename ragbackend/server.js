
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import documentRoutes from "./routes/documentRoutes.js";

dotenv.config();

const app = express();

// CORS configuration
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://pulseur-ai-c7zr.vercel.app"
    ],
    credentials: true
}));

app.use(express.json());

// API routes
app.use("/api/documents", documentRoutes);

// Server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}).catch((error) => {
    console.log("Database connection failed:", error);
});
