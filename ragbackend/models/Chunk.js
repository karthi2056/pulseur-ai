import mongoose from "mongoose";

const DocumentSchema = new mongoose.Schema(
    {
        documentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Document",
            required: true,
        },
        userId: {
            type: String,
            required: true,
        },
        text: {
            required: true,
        },
        embedding:{
            type: [Number],
            required: true,
        }});

export default mongoose.model("Chunk", chunkschema,"documentchunks");

