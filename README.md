# 🎙️ Food Rescue: NGO Dispatch Assistant

An AI-powered, multilingual voice dispatcher built for the Food Rescue platform. This microservice allows NGO volunteers to instantly retrieve real-time logistical data about food donations using nothing but their voice, eliminating the need to navigate complex UIs while on the road.

![Screenshot of the Chatbot UI](./assets/chat-bot-feature.jpeg) 
![Screenshot of the Chatbot UI](./assets/chat-bot-feature-2.jpeg) 
![Screenshot of the Chatbot UI](./assets/chat-bot-feature-3.jpeg)

## 🚀 The Problem It Solves
When NGOs claim a food donation, they often need immediate answers to specific logistical questions (e.g., "Is this dairy-free?", "Where do I park?", "Who is the contact person?"). Calling the restaurant creates friction. This microservice acts as an automated, all-knowing dispatcher that pulls data directly from our live database.

## ✨ Key Features
* **Native Voice Input:** Volunteers can hold a button and speak natively in English, Hindi, or Spanish using the Web Speech API.
* **Zero Hallucination (RAG):** The AI does not guess. It queries MongoDB for the specific restaurant's live data and injects it into the prompt context before answering.
* **Multilingual Voice Synthesis:** Instant, high-fidelity audio responses spoken in the user's preferred language.

## 🧠 Architecture Pipeline
1. **Input:** User speaks into the React frontend UI. Text is sent via WebSockets to the Node.js backend.
2. **Context Retrieval:** Backend fetches the specific `Restaurant` document from MongoDB.
3. **Logic (Gemini):** Google Gemini 1.5 Flash processes the user's question against the database context to generate an accurate, concise text reply.
4. **Voice (ElevenLabs):** The text is streamed to the ElevenLabs API, which returns a multilingual audio buffer.
5. **Output:** The audio buffer is sent back via WebSockets and auto-plays in the volunteer's browser.

## 🛠️ Tech Stack
* **Backend:** Node.js, Express, Socket.io
* **Database:** MongoDB, Mongoose
* **AI & Voice:** Google Gemini 2.5 Flash, ElevenLabs Multilingual V2
* **Frontend Integration:** React, Vite, Web Speech API

## 💻 Local Setup
1. Clone the repository and run `npm install`.
2. Create a `.env` file with the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_string
   GEMINI_API_KEY=your_gemini_key
   ELEVENLABS_API_KEY=your_elevenlabs_key
   ELEVENLABS_VOICE_ID=your_voice_id
3. For UI of the Chat bot you have to refer to the repo : ![Repo Link](https://github.com/himanshudubey7/chatbot-test-ui) 
