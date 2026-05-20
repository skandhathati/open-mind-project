require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai'); // Only used if you have a key

const app = express();
app.use(cors());
app.use(express.json());

// --- MOCK DATABASE (In-Memory) ---
let leaderboard = [
    { name: "AstroNerd", score: 12400 },
    { name: "HistoryBuff", score: 10200 },
    { name: "BioGenius", score: 9800 }
];

// --- AI CONTROLLER ---
// In a real production app, we call OpenAI here.
async function generateJourneyWithAI(topic) {
    const hasApiKey = process.env.OPENAI_API_KEY && !process.env.OPENAI_API_KEY.includes('your-key');

    if (hasApiKey) {
        // REAL AI MODE
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        
        const prompt = `Create a 3-day learning journey for the topic "${topic}". 
        Return ONLY a JSON array with 3 objects. Each object must have: 
        day (number), title (string), content (string), and a quiz object (q: string, options: array of 4 strings, answer: number index). 
        Format: [{}]`;

        const response = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7
        });

        return JSON.parse(response.choices[0].message.content);
    } else {
        // SIMULATION MODE (Fallback if no API Key)
        console.log("Using Simulation Mode (No AI Key found)");
        return [
            {
                day: 1,
                title: `Intro to ${topic}`,
                content: `Welcome! Today we explore the origins and basic definition of ${topic}.`,
                quiz: { q: `What is the core definition of ${topic}?`, options: ["A basic concept", "A complex theory", "A movie", "A food"], answer: 0 }
            },
            {
                day: 2,
                title: `Deep Dive: ${topic}`,
                content: `Yesterday was basics. Today we look at the history and nuances of ${topic}.`,
                quiz: { q: `Which era defined ${topic}?`, options: ["Ancient times", "Modern Era", "Future", "Pre-historic"], answer: 1 }
            },
            {
                day: 3,
                title: `Application of ${topic}`,
                content: `How to use ${topic} in your daily life and future trends.`,
                quiz: { q: `How can you apply ${topic}?`, options: ["Ignoring it", "Practicing it", "Sleeping", "Deleting it"], answer: 1 }
            }
        ];
    }
}

// --- ROUTES ---

// 1. Generate Journey
app.post('/api/generate', async (req, res) => {
    const { topic } = req.body;
    try {
        const journey = await generateJourneyWithAI(topic);
        res.json({ success: true, data: journey });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "AI Error" });
    }
});

// 2. Submit Score
app.post('/api/score', (req, res) => {
    const { name, score } = req.body;
    // Add new score to leaderboard and sort
    leaderboard.push({ name, score });
    leaderboard.sort((a, b) => b.score - a.score);
    res.json({ success: true, leaderboard });
});

// 3. Get Leaderboard
app.get('/api/leaderboard', (req, res) => {
    res.json(leaderboard);
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});