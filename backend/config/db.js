import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Atlas connected successfully");
    } catch (error) {
        console.log("Database connection failed:", error.message);
        process.exit(1);
    }
};

export default connectDB;