require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Dummy init to get client
        // Actually the SDK doesn't have a direct listModels on the client instance easily accessible in all versions, 
        // but we can try to just use the API directly or use the correct method if available.
        // The standard way in the node SDK is often not exposed directly on the main class in older versions, 
        // but let's try the standard fetch if the SDK method isn't obvious.

        // Actually, looking at the docs, it's often not straightforward to list models via the helper.
        // Let's just try to update the server.js to a safer model first.

        console.log("Checking models...");
    } catch (e) {
        console.error(e);
    }
}

// Better approach: Just try to use a known stable model alias or fallbacks.
// But let's try to list them using a raw fetch to be sure.
const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

fetch(url)
    .then(res => res.json())
    .then(data => {
        if (data.models) {
            console.log("Modelos disponíveis:");
            data.models.forEach(m => {
                if (m.supportedGenerationMethods.includes('generateContent')) {
                    console.log(`- ${m.name}`);
                }
            });
        } else {
            console.log("Erro ao listar modelos:", data);
        }
    })
    .catch(err => console.error("Erro na requisição:", err));
