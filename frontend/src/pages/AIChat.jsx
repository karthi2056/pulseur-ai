
import React, { useState } from "react";
import axios from "axios";
import "./AIChat.css";

function AIChat() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const sendQuestion = async (e) => {
        e.preventDefault();

        if (!question.trim()) return;

        const userQuestion = question;

        setMessages((prev) => [
            ...prev,
            { role: "user", content: userQuestion }
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/ai/ask",
                { question: userQuestion }
            );

            setMessages((prev) => [
                ...prev,
                {
                    role: "ai",
                    content: response.data.answer
                }
            ]);
        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    role: "ai",
                    content: error.response?.data?.message ||
                        "Unable to connect to AI. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="ai-page">
            <div className="ai-header">
                <h2>FraudShield AI Assistant</h2>
                <p>Ask questions about transaction fraud and financial security.</p>
            </div>

            <div className="chat-container">
                <div className="chat-messages">
                    {messages.length === 0 && (
                        <div className="welcome-message">
                            <h3>Welcome to FraudShield AI</h3>
                            <p>How can I help you today?</p>
                        </div>
                    )}

                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`message ${msg.role}`}
                        >
                            <strong>
                                {msg.role === "user" ? "You" : "FraudShield AI"}
                            </strong>
                            <p>{msg.content}</p>
                        </div>
                    ))}

                    {loading && (
                        <div className="message ai">
                            <strong>FraudShield AI</strong>
                            <p>Thinking...</p>
                        </div>
                    )}
                </div>

                <form className="chat-input" onSubmit={sendQuestion}>
                    <input
                        type="text"
                        placeholder="Ask something about fraud detection..."
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        disabled={loading}
                    />

                    <button type="submit" disabled={loading || !question.trim()}>
                        {loading ? "Sending..." : "Send"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AIChat;
