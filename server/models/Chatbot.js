
const db = require("../database/connect");
const dotenv = require("dotenv");

dotenv.config();

class Chatbot {

    // Documents used as the knowledge base for RAG
static documents = [
    `
    Special Educational Needs and Disabilities (SEND) refers to
    children and young people who have a learning difficulty or
    disability that means they need additional support.
    `,
    `
    Children with SEND can have different sensory requirements.
    Some children may benefit from quiet environments with low
    sensory stimulation. This can include reduced background noise,
    limited crowds and fewer overwhelming visual distractions.
    `,
    `
    Accessibility is important when selecting activities for
    children with SEND. Some children may require step-free access,
    wheelchair accessibility or facilities that accommodate
    different physical needs.
    `,
    `
    Some children with SEND may benefit from activities supported
    by staff who have experience or training in supporting
    additional needs. Staff should be able to understand individual
    requirements and provide appropriate assistance.
    `
];


    static clientPromise = null;

    static async getClient() {

        if (!this.clientPromise) {

            this.clientPromise = import("openai").then(({ default: OpenAI }) => {

                return new OpenAI({
                    apiKey: process.env.OPENAI_API_KEY
                });

            });
        }

        return this.clientPromise;
    }

    static extractorPromise = null;

    static async getExtractor() {

        if (!this.extractorPromise) {

            this.extractorPromise = import("@xenova/transformers").then(
                async ({ pipeline }) => {

                    return pipeline(
                        "feature-extraction",
                        "Xenova/all-MiniLM-L6-v2"
                    );

                }
            );
        }

        return this.extractorPromise;
    }

    // Generate embeddings for the knowledge base
    static async generateEmbeddings() {

        const extractor = await this.getExtractor();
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


    static docEmbeddingsPromise = null;

    // Generate embeddings only when required
    static async getDocEmbeddings() {

        if (!this.docEmbeddingsPromise) {

            this.docEmbeddingsPromise = this.generateEmbeddings();

        }

        return this.docEmbeddingsPromise;
    }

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

        // Initialise the embedding model
        const extractor = await this.getExtractor();

        // Retrieve or generate document embeddings
        const docEmbeddings = await this.getDocEmbeddings();

        // Generate an embedding for the user's question
        const output = await extractor(question, {
            pooling: "mean",
            normalize: true
        });

        const questionEmbedding = Array.from(output.data);

        // Compare question embedding with document embeddings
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

        // Initialise OpenAI client
        const client = await this.getClient();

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

                Keep the answer to one or two sentences introducing the
                recommended activities; the app shows the details as cards.

                Respond with JSON only, in this exact shape:
                {"answer": "<your written reply>", "activity_ids": [<activity_id values of the activities you recommend, or an empty array>]}
                Use the activity_id values exactly as they appear in the database information.
            `,

            input: `
                CONTEXT:
                ${context}

                USER QUESTION:
                ${question}

                Respond in JSON.
            `,

            text: { format: { type: "json_object" } }
        });

        let parsed;
        try {
            parsed = JSON.parse(response.output_text);
        } catch {
            return { answer: response.output_text, activities: [] };
        }

        const ids = new Set((parsed.activity_ids ?? []).map(String));

        const recommended = activities.filter(
            (activity) => ids.has(String(activity.activity_id))
        );

        return { answer: parsed.answer, activities: recommended };
    }
}

module.exports = Chatbot;
