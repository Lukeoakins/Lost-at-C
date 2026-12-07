
const Chatbot = require("../models/Chatbot");

async function chat(req, res) {

    try {

        const { question } = req.body;

        if (!question || typeof question !== "string" || !question.trim()) {
            return res.status(400).json({
                error: "A question is required"
            });
        }

        const answer = await Chatbot.askQuestion(question);

        return res.status(200).json({ answer });

    } catch (error) {

        console.error("Chatbot error:", error);

        return res.status(500).json({
            error: "Something went wrong with the chatbot"
        });

    }
}

module.exports = {
    chat
};
