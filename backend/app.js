import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js"

const app = express();

// CORS configuration
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

// Read JSON data
app.use(express.json());
app.use("/api/ai",aiRouter);
// Read cookies
app.use(cookieParser());

// Display uploaded images
app.use("/uploads", express.static("uploads"));

// Security headers
app.use(helmet());

// Student API routes
app.use("/api/students", studentRouter);

// Simple API route
app.get("/api/student", (req, res) => {
    res.json({
        message: "student api route"
    });
});

app.get("/health", (req, res) => {
    res.status(200).json({ success: true, message: "Backend is running" });
});

// Test error route
app.get("/api/test", (req, res, next) => {
    next(new Error("demo error"));
});

// Error handling
app.use(errorHandler);

export default app;