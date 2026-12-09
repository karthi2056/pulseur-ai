import groq from "../config/groq.js";

export const askAI = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a question"
            });
        }

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role: "system",
                    content: "You are FraudShield AI, an assistant that helps users understand transaction fraud, suspicious activity, and financial security."
                },
                {
                    role: "user",
                    content: question.trim()
                }
            ],
            temperature: 0.7,
            max_tokens: 1000
        });

        res.status(200).json({
            success: true,
            answer: response.choices[0].message.content
        });

    } catch (error) {
        console.error("Groq API Error:", error);

        res.status(error.status || 500).json({
            success: false,
            message: error.message || "Unable to generate AI response"
        });
    }
};