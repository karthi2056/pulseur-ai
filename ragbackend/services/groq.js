import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

let groq;

const getGroqClient = () => {
    const apiKey = process.env.GROQ_API_KEY?.trim();
    if (!apiKey) {
        throw new Error("GROQ_API_KEY is not configured. Add it to ragbackend/.env to use Groq features.");
    }

    if (!groq) {
        groq = new Groq({ apiKey });
    }

    return groq;
};

export const generateAnswer = async (context, question) => {
    if (typeof context !== "string" || !context.trim()) {
        throw new Error("Document context is required");
    }
    if (typeof question !== "string" || !question.trim()) {
        throw new Error("Question is required");
    }

    const response = await getGroqClient().chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
            {
                role: "system",
                content: "Answer only from the document context provided by the user.",
            },
            {
                role: "user",
                content: `Document:\n${context}\n\nQuestion:\n${question}\n\nIf the answer is not in the document, say "Answer not found in the uploaded document".`,
            },
        ],
        temperature: 0.2,
    });

    return response.choices[0]?.message?.content ?? "";
};

export const answerQuestion = generateAnswer;
