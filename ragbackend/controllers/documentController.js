
import { PDFParse } from "pdf-parse";
import mongoose from "mongoose";

import Document from "../models/Document.js";
import Chunk from "../models/Chunk.js";

import {
    createEmbedding,
    generateAnswer
} from "../services/groq.js";


// Split PDF text into chunks
const splitText = (text) => {

    const words = text.split(/\s+/);
    const chunks = [];

    for (let i = 0; i < words.length; i += 150) {
        chunks.push(words.slice(i, i + 180).join(" "));
    }

    return chunks;
};


// Upload PDF
export const uploadDocuments = async (req, res) => {

    let document;

    try {

        if (!req.file) {
            return res.status(400).json({
                message: "Please upload PDF"
            });
        }

        if (!req.userId) {
            return res.status(401).json({
                message: "User not Authenticated"
            });
        }


        // Read PDF
        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)
        });

        let result;

        try {
            result = await parser.getText();
        } finally {
            await parser.destroy();
        }

        const pdfText = result.text;

        if (!pdfText?.trim()) {
            return res.status(400).json({
                message: "No readable text found in PDF"
            });
        }


        // Split PDF text
        const textChunks = splitText(pdfText);


        // Save document
        document = await Document.create({
            userId: req.userId,
            fileName: req.file.originalname
        });


        // Generate embeddings and prepare chunks
        const chunkDocuments = [];

        for (const text of textChunks) {

            const embedding = await createEmbedding(
                text,
                "RETRIEVAL_DOCUMENT"
            );

            chunkDocuments.push({
                documentId: document._id,
                userId: req.userId,
                text,
                embedding
            });
        }


        // Save chunks
        await Chunk.insertMany(chunkDocuments);

        return res.status(201).json({
            message: "PDF upload successfully",
            documentId: document._id,
            fileName: document.fileName,
            totalChunks: chunkDocuments.length
        });

    } catch (error) {

        console.log("Upload Error:", error);

        // Delete incomplete upload
        if (document) {

            await Chunk.deleteMany({
                documentId: document._id
            });

            await Document.findByIdAndDelete(document._id);
        }

        return res.status(500).json({
            message: "PDF upload failed",
            error: error.message
        });
    }
};


// Ask question
export const askQuestion = async (req, res) => {

    try {

        const { question, documentId } = req.body;


        // Check login
        if (!req.userId) {
            return res.status(401).json({
                message: "User not Authenticated"
            });
        }


        // Validate input
        if (!question?.trim() || !documentId) {
            return res.status(400).json({
                message: "Question and document ID required"
            });
        }


        // Validate document ID
        if (!mongoose.isValidObjectId(documentId)) {
            return res.status(400).json({
                message: "Invalid document ID"
            });
        }


        // Find user's PDF
        const document = await Document.findOne({
            _id: documentId,
            userId: req.userId
        });

        if (!document) {
            return res.status(404).json({
                message: "PDF not found"
            });
        }


        // Generate question embedding
        const embedding = await createEmbedding(
            question,
            "RETRIEVAL_QUERY"
        );


        // Search matching chunks using MongoDB
        const chunks = await Chunk.aggregate([

            {
                $vectorSearch: {
                    index: "vector_index",
                    path: "embedding",
                    queryVector: embedding,
                    numCandidates: 50,
                    limit: 3,

                    filter: {
                        $and: [
                            {
                                userId: {
                                    $eq: req.userId
                                }
                            },
                            {
                                documentId: {
                                    $eq: document._id
                                }
                            }
                        ]
                    }
                }
            }

        ]);


        // Check search results
        if (chunks.length === 0) {
            return res.json({
                question,
                answer: "Answer not found in uploaded document."
            });
        }


        // Prepare context
        const context = chunks
            .map((chunk) => chunk.text)
            .join("\n");


        // Generate answer using Groq
        const answer = await generateAnswer(
            context,
            question
        );


        return res.status(200).json({
            question,
            answer
        });

    } catch (error) {

        console.log("Question Error:", error);

        return res.status(500).json({
            message: "Question answering failed",
            error: error.message
        });
    }
};
