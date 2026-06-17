# Power BI AI Chatbot — KPMG Digital Lighthouse

An AI-powered chatbot embedded inside Power BI dashboards, built for enterprise use cases like KPMG, Shell, and other audit/consulting clients.

## What it does
- Embeds a conversational AI assistant directly inside any Power BI dashboard
- Uses DAX measures to inject dashboard context (selected filters, KPIs) into the chatbot
- Powered by Groq (free tier) + Llama 3.3 70B — no paid API keys required
- Works with any Power BI dataset — just swap the DAX measure

## Tech Stack
- Node.js + Express (backend server)
- Groq SDK (free LLM API)
- Power BI HTML Content Visual (iframe embed)
- DAX (context injection)

## Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/YourUsername/pbi-ai-chatbot.git
cd pbi-ai-chatbot
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add your Groq API key
Create a `.env` file:
Get a free key at: https://console.groq.com

### 4. Run the server
```bash
node server.js
```
Server runs at http://localhost:3000

### 5. Power BI Setup
- Install the HTML Content visual from the marketplace
- Create a new DAX measure in your report:

```dax
ChatBotEmbed = 
VAR SelectedItem = SELECTEDVALUE('YourTable'[YourColumn], "None")
RETURN
"<iframe src='http://localhost:3000/?selected=" & SelectedItem & "' width='100%' height='100%' style='border:none;'></iframe>"
```
- Add the HTML Content visual to your dashboard
- Drag the ChatBotEmbed measure into the visual field

## Limitations
| Limitation | Reason |
|---|---|
| localhost:3000 only works on your machine | Deploy to Azure App Service for enterprise |
| Groq free tier has rate limits | Use paid Groq or Azure OpenAI for production |
| DAX context is just the selected value | Full Power BI Service + JS API for richer data |

## Demo
Built using T20 World Cup Cricket dataset as a demo dashboard.
Adaptable to any enterprise dataset — Sales, HR, Finance, Audit.

## Author
Built by Niharika — KPMG Digital Lighthouse Intern