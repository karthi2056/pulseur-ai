
import mongoose from "mongoose";

const chunkSchema = new mongoose.Schema({

    documentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
        required: true
    },

    userId: {
        type: String,
        required: true
    },

    text: {
        type: String,
        required: true
    },

    embedding: {
        type: [Number],
        required: true
    }

}, {
    timestamps: true
});

const Chunk = mongoose.model("Chunk", chunkSchema);

export default Chunk;
