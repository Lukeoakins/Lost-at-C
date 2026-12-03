import OpenAI from "openai";
import dotenv from "dotenv";
import { pipeline } from "@xenova/transformers";
import db from "../database/connect.js";

dotenv.config({ path: "../.env" });

const client = new OpenAI();

// 1. Sample document containing SEND definition
const documents = [
    `
    Special Educational Needs and Disabilities (SEND) refers
    to children and young people who have a learning difficulty
    or disability that means they need additional support
    compared to other children of the same age.

    Special educational needs may include difficulties with
    learning, communication, interaction, emotional development
    or physical abilities.

    Disabilities may include physical impairments, sensory
    impairments, autism and other long-term conditions.

    Support for children with SEND can include adapted teaching,
    additional learning resources, specialist equipment,
    accessibility adjustments and support from trained staff.
    `
];

// 2. Load the local embedding model
const extractor = await pipeline(
    "feature-extraction",
    "Xenova/all-MiniLM-L6-v2"
);

// 3. Generate document embeddings
async function generateEmbeddings() {

    const embeddings = [];

    for (const document of documents) {

        const output = await extractor(document, {
            pooling: "mean",
            normalize: true
        });

        embeddings.push(Array.from(output.data));
    }

    return embeddings;
}

// 4. Calculate cosine similarity
function cosineSimilarity(a, b) {

    const dotProduct = a.reduce(
        (sum, value, i) => sum + value * b[i], 0
    );

    const magnitudeA = Math.sqrt(
        a.reduce((sum, value) => sum + value * value, 0)
    );

    const magnitudeB = Math.sqrt(
        b.reduce((sum, value) => sum + value * value, 0)
    );

    return dotProduct / (magnitudeA * magnitudeB);
}

// 5. Retrieve database information from Supabase
async function retrieveDatabaseData() {

    const result = await db.query(
        "SELECT * FROM activities"
    );

    return result.rows;
}

// 6. Ask a question
async function askQuestion(question, docEmbeddings) {

    // Generate question embedding locally
    const output = await extractor(question, {
        pooling: "mean",
        normalize: true
    });

    const questionEmbedding = Array.from(output.data);

    // Compare question against document embeddings
    const scores = docEmbeddings.map(docEmbedding =>
        cosineSimilarity(questionEmbedding, docEmbedding)
    );

    // Find the most relevant document
    const bestIndex = scores.indexOf(Math.max(...scores));

    const retrievedDocument = documents[bestIndex];

    // Retrieve database records
    const databaseResults = await retrieveDatabaseData();

    // Combine document and database context
    const context = `
        DOCUMENT CONTEXT:
        ${retrievedDocument}

        DATABASE CONTEXT:
        ${JSON.stringify(databaseResults, null, 2)}
    `;

    // Generate answer using retrieved context
    const answer = await client.responses.create({
        model: "gpt-4.1-mini",

        instructions: `
            You are a helpful assistant.

            Answer the user's question using the supplied context.

            Use both document and database information where relevant.

            Do not invent activities or information that is not
            present in the supplied context.

            If the context does not contain the answer,
            say that you do not have enough information.
            Do not offer to help find more information on stuff you dont have enough information on 
        `,

        input: `
            Context:
            ${context}

            Question:
            ${question}
        `
    });

    return answer.output_text;
}

// 7. Run chatbot
async function main() {

    const docEmbeddings = await generateEmbeddings();

    const question = "any activities in pimlico?";

    const answer = await askQuestion(question, docEmbeddings);

    console.log("\nQuestion:", question);
    console.log("\nAnswer:", answer);
}

main().catch(console.error);