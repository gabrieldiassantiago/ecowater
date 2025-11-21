require('dotenv').config();
const express = require('express');
const multer = require('multer');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const cors = require('cors');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3000;

// Configuração do middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Configuração do Multer para upload de arquivos (usando memória para processamento rápido)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Inicialização do Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Função auxiliar para converter buffer para o formato do GoogleGenerativeAI
function fileToGenerativePart(buffer, mimeType) {
    return {
        inlineData: {
            data: buffer.toString('base64'),
            mimeType
        },
    };
}

app.post('/upload', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Nenhuma imagem enviada.' });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ error: 'API Key do Gemini não configurada.' });
        }

        // Modelo Gemini (usando o 2.0 Flash que é rápido e multimodal)
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

        const prompt = `Analise esta conta de água. Extraia os dados e sugira dicas de economia.
    Retorne APENAS um objeto JSON válido (sem markdown, sem \`\`\`json) com a seguinte estrutura:
    {
      "consumption": "O consumo total identificado (ex: 15m³)",
      "total_value": "O valor total da conta (ex: R$ 150,00)",
      "billing_period": "O período de referência (ex: Jan/2024)",
      "tips": [
        {
          "title": "Título curto da dica",
          "description": "Explicação prática do que fazer.",
          "estimated_savings": "Estimativa de economia (ex: R$ 20,00/mês)"
        }
      ]
    }`;

        const imagePart = fileToGenerativePart(req.file.buffer, req.file.mimetype);

        const result = await model.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();

        // Tentar limpar o markdown se o modelo retornar ```json
        const cleanedText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        const jsonResponse = JSON.parse(cleanedText);

        res.json({
            success: true,
            data: jsonResponse
        });

    } catch (error) {
        console.error('Erro ao processar:', error);
        res.status(500).json({
            success: false,
            error: 'Erro ao processar a imagem com o Gemini.',
            details: error.message
        });
    }
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});
