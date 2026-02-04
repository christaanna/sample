import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper function to find best match from DB
async function findBestResponse(input) {
    const inputLower = input.toLowerCase();

    // First, try to find a direct match in company knowledge
    const query = `
        SELECT response, keywords 
        FROM company_knowledge
    `;

    try {
        const { rows } = await db.query(query);

        // Simple keyword matching logic
        // In a real production app, this would use Full Text Search (tsvector) or Vector Embeddings
        let bestMatch = null;
        let maxKeywords = 0;

        for (const row of rows) {
            let matches = 0;
            // row.keywords is an array of strings
            for (const keyword of row.keywords) {
                if (inputLower.includes(keyword.toLowerCase())) {
                    matches++;
                }
            }
            if (matches > maxKeywords) {
                maxKeywords = matches;
                bestMatch = row;
            }
        }

        if (bestMatch && maxKeywords > 0) {
            return bestMatch.response;
        }

    } catch (err) {
        console.error('Error querying database:', err);
    }

    return null;
}

// Chat API Endpoint
app.post('/api/chat', async (req, res) => {
    const { message, sender, userId } = req.body;

    if (!message) {
        return res.status(400).json({ error: 'Message is required' });
    }

    // 1. Save User Message to History
    try {
        await db.query(
            'INSERT INTO chat_history (user_id, sender, message) VALUES ($1, $2, $3)',
            [userId || 'anonymous', 'user', message]
        );
    } catch (err) {
        console.error('Error saving user message:', err);
        // Continue even if logging fails, but ideally handle this
    }

    // 2. Determine Response
    let reply = "";

    // Detect "human agent" request
    if (message.toLowerCase().includes('human') || message.toLowerCase().includes('agent')) {
        reply = "I can connect you with our team. Please provide your contact details or email us at contact@vorcastechlab.com.";
    }
    else {
        // Search Knowledge Base
        const dbResponse = await findBestResponse(message);

        if (dbResponse) {
            reply = dbResponse;
        } else {
            // STRICT MODE: Refuse unrelated questions
            // We use a simple heuristic: if no keywords matched our knowledge base, we assume it's out of scope.
            // However, we should also check if it's a greeting.
            const greetings = ['hi', 'hello', 'hey', 'greetings'];
            if (greetings.some(g => message.toLowerCase().includes(g))) {
                reply = "Hi there! 👋 Welcome to Vorcas Tech Lab. How can I help you regarding our services?";
            } else {
                reply = "I can help only with enquiries related to Vorcas Tech Lab.";
            }
        }
    }

    // 3. Save Bot Response to History
    try {
        await db.query(
            'INSERT INTO chat_history (user_id, sender, message) VALUES ($1, $2, $3)',
            [userId || 'anonymous', 'bot', reply]
        );
    } catch (err) {
        console.error('Error saving bot message:', err);
    }

    // 4. Return Response
    res.json({ reply });
});

// Start Server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
