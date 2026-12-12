import express from "express";

import {
    uploadDocuments,
    askQuestion
} from "../controllers/documentController.js";

import upload, { handleUploadError } from "../middleware/upload.js";

const router = express.Router();

router.use((req, res, next) => {
    req.userId = "user_001";
    next();
});

router.post("/upload", upload.single("file"), handleUploadError, uploadDocuments);

router.post("/ask", askQuestion);

export default router;