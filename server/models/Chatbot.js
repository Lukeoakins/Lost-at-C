
const db = require("../database/connect");
const OpenAI = require("openai");
const { pipeline } = require("@xenova/transformers");
const dotenv = require("dotenv");

dotenv.config();

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

class Chatbot {

    // Documents used as the knowledge base for RAG
    static documents = [
        `
        Special Educational Needs and Disabilities (SEND) refers to
        children and young people who have a learning difficulty or
        disability that means they need additional support.

        Children with SEND can have different accessibility and
        sensory requirements. Some may benefit from quiet environments,
        low sensory stimulation, trained staff, step-free access,
        communication support and smaller groups.

        Activities should be considered according to each child's
        individual needs and preferences.
        `
    ];

    // Initialise the embedding model
    static extractorPromise = pipeline(
        "feature-extraction",
        "Xenova/all-MiniLM-L6-v2"
    );

    // Generate embeddings for the knowledge base
    static async generateEmbeddings() {

        const extractor = await this.extractorPromise;
        const embeddings = [];

        for (const document of this.documents) {

            const output = await extractor(document, {
                pooling: "mean",
                normalize: true
            });

            embeddings.push(Array.from(output.data));
        }

        return embeddings;
    }

    // Store the generated embeddings
    static docEmbeddingsPromise = this.generateEmbeddings();

    // Calculate cosine similarity between two embeddings
    static cosineSimilarity(a, b) {

        const dotProduct = a.reduce(
            (sum, value, i) => sum + value * b[i],
            0
        );

        const magnitudeA = Math.sqrt(
            a.reduce((sum, value) => sum + value * value, 0)
        );

        const magnitudeB = Math.sqrt(
            b.reduce((sum, value) => sum + value * value, 0)
        );

        if (magnitudeA === 0 || magnitudeB === 0) {
            return 0;
        }

        return dotProduct / (magnitudeA * magnitudeB);
    }

    // Retrieve all activities from the database
    static async getAllActivities() {

        const response = await db.query(
            "SELECT * FROM activities"
        );

        return response.rows;
    }

    // Retrieve activities by location
    static async getActivitiesByLocation(location) {

        const response = await db.query(
            "SELECT * FROM activities WHERE location ILIKE $1",
            [`%${location}%`]
        );

        return response.rows;
    }

    // Main chatbot function
    static async askQuestion(question) {

        // Initialise the embedding model and retrieve document embeddings
        const extractor = await this.extractorPromise;
        const docEmbeddings = await this.docEmbeddingsPromise;

        // Generate an embedding for the user's question
        const output = await extractor(question, {
            pooling: "mean",
            normalize: true
        });

        const questionEmbedding = Array.from(output.data);

        // Compare the question embedding with document embeddings
        const scores = docEmbeddings.map(docEmbedding =>
            this.cosineSimilarity(questionEmbedding, docEmbedding)
        );

        // Find the most relevant document
        const bestIndex = scores.indexOf(Math.max(...scores));

        const retrievedDocument = this.documents[bestIndex];

        // Retrieve activities from the database
        const activities = await this.getAllActivities();

        // Combine document and database information
        const context = `
            KNOWLEDGE BASE:
            ${retrievedDocument}

            ACTIVITIES FROM DATABASE:
            ${JSON.stringify(activities, null, 2)}
        `;

        // Generate an answer using OpenAI
        const response = await client.responses.create({

            model: "gpt-4.1-mini",

            instructions: `
                You are a helpful assistant that helps parents and
                carers find suitable activities for children with SEND.

                Use the supplied knowledge base and database information
                to answer the user's question.

                Consider accessibility, sensory requirements and
                individual preferences where relevant.

                Only recommend activities that exist in the supplied
                database information.

                Do not invent activities, locations, accessibility
                features or other information.

                If the supplied information is insufficient to answer
                the question, clearly explain this to the user.
            `,

            input: `
                CONTEXT:
                ${context}

                USER QUESTION:
                ${question}
            `
        });

        return response.output_text;
    }
}

module.exports = Chatbot;
