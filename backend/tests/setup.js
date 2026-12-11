import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectTestDB = async () => {
    if (!process.env.MONGO_URL) {
        throw new Error("MONGO_URL is missing");
    }

    await mongoose.connect(process.env.MONGO_URL);

    console.log("Test database connected");
};

export const clearTestDB = async () => {
    const collections = mongoose.connection.collections;

    for (const key in collections) {
        await collections[key].deleteMany({});
    }
};

export const closeTestDB = async () => {
    await mongoose.connection.close();
};