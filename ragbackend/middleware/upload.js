import multer from "multer";

const storage = multer.memoryStorage();
export const MAX_FILE_SIZE = 25 * 1024 * 1024;

const upload = multer({ storage,
    limits: { fileSize: MAX_FILE_SIZE },

    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf") {
            cb(null, true);
        } else {
            cb(new Error("Only PDF files are allowed"));
        }
    }
 });

export const handleUploadError = (error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === "LIMIT_FILE_SIZE") {
            return res.status(413).json({
                message: `PDF must be ${MAX_FILE_SIZE / (1024 * 1024)} MB or smaller`
            });
        }

        return res.status(400).json({ message: error.message });
    }

    if (error.message === "Only PDF files are allowed") {
        return res.status(400).json({ message: error.message });
    }

    next(error);
};

export default upload;