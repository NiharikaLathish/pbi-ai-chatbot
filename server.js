require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk');

const app = express();
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/chat', async (req, res) => {
  const { message, context } = req.body;
  const systemPrompt = context
    ? `You are an expert business analyst AI assistant embedded inside a Power BI dashboard at KPMG. The user is viewing: ${context}. Be concise and analytical.`
    : `You are an expert business analyst AI assistant embedded inside a Power BI dashboard at KPMG. Be concise and analytical.`;
  try {
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ],
      max_tokens: 512,
      temperature: 0.4,
    });
    res.json({ reply: completion.choices[0].message.content });
  } catch (err) {
    console.error('Groq error:', err.message);
    res.status(500).json({ reply: 'Error contacting AI.' });
  }
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
