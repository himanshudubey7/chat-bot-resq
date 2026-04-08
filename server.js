require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());


const Restaurant = require('./models/restro');

const { generateChatbotResponse } = require('./services/gemini');
const { generateAudioBuffer } = require('./services/elevenlabs');
// Create the HTTP server and attach Socket.io
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Update this to your React frontend URL in production
    methods: ["GET", "POST"]
  }
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// Socket.io Connection Logic
io.on('connection', (socket) => {
  console.log(`🔌 New client connected: ${socket.id}`);

  // Listen for the frontend request
  socket.on('ask_chatbot', async (payload) => {
    const { restaurantId, userMessage, preferredLanguage } = payload;
    try {
      // 1. Fetch from DB
      const restaurantData = await Restaurant.findById(restaurantId);
      if (!restaurantData) return socket.emit('bot_error', { message: "Restaurant not found." });

      // 2. Generate Text
      const aiTextResponse = await generateChatbotResponse(userMessage, restaurantData, preferredLanguage);
      
      // 3. Emit Text Instantly
      socket.emit('bot_text_response', { text: aiTextResponse });

      // 4. ISOLATE THE AUDIO LOGIC
      try {
        const audioBuffer = await generateAudioBuffer(aiTextResponse);
        socket.emit('bot_audio_response', { audio: audioBuffer });
      } catch (audioError) {
        // If ElevenLabs fails, we just log it, but we DON'T send an error to the user UI
        // because they already got the text response perfectly!
        console.log("⚠️ Audio skipped or failed, but text was delivered.");
      }

    } catch (error) {
      // This will now only trigger if Gemini or MongoDB completely fails
      console.error("Critical Chat Error:", error);
      socket.emit('bot_error', { message: "Sorry, I am having trouble connecting right now." });
    }
  });

  socket.on('disconnect', () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Chatbot Microservice running on port ${PORT}`);
});