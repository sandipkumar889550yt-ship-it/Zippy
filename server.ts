import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // API Endpoints
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'Zippy', timestamp: new Date().toISOString() });
  });

  // AI Assistant endpoint
  app.post('/api/ai/process', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({ error: 'GEMINI_API_KEY environment variable is not set.' });
      }

      const { prompt, mode, context } = req.body;
      const ai = new GoogleGenAI({ apiKey });

      let systemInstruction = 'You are Zippy AI, a super fast, helpful, concise micro-assistant built into Zippy utility suite. Give clean, actionable, crisp responses without unnecessary fluff.';

      if (mode === 'json_fix') {
        systemInstruction = 'You are a JSON repair and formatting expert. Output ONLY valid, correctly formatted JSON based on the user input. Do not wrap in markdown unless requested.';
      } else if (mode === 'caption') {
        systemInstruction = 'You are a social media viral video caption generator for Zippy short videos. Generate catchy, trending captions, translated into Hindi, English, Chinese, and Russian, along with top hashtags.';
      } else if (mode === 'image_to_video') {
        systemInstruction = 'You are an AI video director. Given an image prompt and style, design a short video motion concept (8s to 60s), visual effects, overlay text, and background audio beats.';
      } else if (mode === 'summarize') {
        systemInstruction = 'Summarize the input text concisely with key bullet points and a TL;DR section.';
      } else if (mode === 'regex') {
        systemInstruction = 'Generate a Regex pattern based on the user description. Provide the pattern, flag explanation, and example usage clearly.';
      } else if (mode === 'code_explain') {
        systemInstruction = 'Explain the code snippet simply and suggest speed/performance optimizations if applicable.';
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nContext/Input:\n${context || ''}\n\nUser Request: ${prompt}` }] }
        ]
      });

      res.json({ result: response.text });
    } catch (err: any) {
      console.error('Error in Zippy AI route:', err);
      res.status(500).json({ error: err.message || 'Failed to process request' });
    }
  });

  // Postal / ZIP code lookup proxy API (using Zippopotam.us open API with fallback data)
  app.get('/api/zipcode/:country/:zip', async (req, res) => {
    try {
      const { country = 'us', zip } = req.params;
      const response = await fetch(`https://api.zippopotam.us/${country}/${zip}`);
      if (!response.ok) {
        return res.status(444).json({ error: 'ZIP code not found' });
      }
      const data = await response.json();
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to lookup ZIP code' });
    }
  });

  // Vite middleware for development vs static in production
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`⚡ Zippy Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
