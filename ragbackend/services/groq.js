
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

let groq;

// Connect to Groq
const getGroq = () => {
    if (!process.env.GROQ_API_KEY) {
        throw new Error("GROQ_API_KEY is missing");
    }

    if (!groq) {
        groq = new Groq({
            apiKey: process.env.GROQ_API_KEY
        });
    }

    return groq;
};


// Generate embedding for PDF text or question
export const createEmbedding = async (text, taskType) => {
    if (!text?.trim()) {
        throw new Error("Text is required for embedding");
    }

    const response = await getGroq().embeddings.create({
        model: "nomic-embed-text-v1_5",
        input: text,
        encoding_format: "float"
    });

    return response.data[0].embedding;
};


// Generate answer using Groq AI
export const generateAnswer = async (context, question) => {
    if (!context?.trim()) {
        throw new Error("Document context is required");
    }

    if (!question?.trim()) {
        throw new Error("Question is required");
    }

    const response = await getGroq().chat.completions.create({
        model: "openai/gpt-oss-20b",

        messages: [
            {
                role: "system",
                content: "Answer only using the provided document. If the answer is not available, say Answer not found in the uploaded document."
            },
            {
                role: "user",
                content: `Document:\n${context}\n\nQuestion:\n${question}`
            }
        ],

        temperature: 0.2
    });

    return response.choices[0]?.message?.content ?? "";
};
