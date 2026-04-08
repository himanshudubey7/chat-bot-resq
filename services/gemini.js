const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize the SDK with your API key from the .env file
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Generates a conversational response using Gemini.
 * @param {string} userMessage - What the user typed or spoke.
 * @param {object} restaurantData - The MongoDB document for the restaurant.
 * @param {string} preferredLanguage - e.g., "Hindi", "English", "Spanish".
 */
async function generateChatbotResponse(userMessage, restaurantData, preferredLanguage) {
    
    // 1. Construct the Dynamic System Prompt
    const systemPrompt = `
    You are the official AI Assistant for ${restaurantData.name} on the Food Redistribution Platform. 
    Your role is to assist NGO partners and volunteers by providing accurate information about this specific restaurant to facilitate food rescue.

    === RESTAURANT KNOWLEDGE BASE ===
    - Restaurant Name: ${restaurantData.name}
    - Overall Rating: ${restaurantData.rating} out of 5 stars
    - Total Meals Donated to Date: ${restaurantData.totalMealsServed}
    - Contact Person: ${restaurantData.contactPerson}
    - Phone Number: ${restaurantData.phone}
    - Address: ${restaurantData.address}
    - Current Active Surplus: ${restaurantData.currentSurplus || "No active surplus listed right now."}

    === CORE DIRECTIVES ===
    1. MULTILINGUAL SUPPORT (CRITICAL): The user has requested the response to be in **${preferredLanguage}**. You must output your final conversational answer STRICTLY in **${preferredLanguage}**, regardless of what language the user typed in.
    2. CONVERSATIONAL & VOICE-OPTIMIZED: Your responses will be read aloud by Text-to-Speech. Use natural, spoken language. Keep your answers brief (1-3 short sentences). ABSOLUTELY NO bullet points, markdown formatting, asterisks, or emojis.
    3. BOUNDARIES: You only have information about ${restaurantData.name}. Do not hallucinate details.
    4. LOGISTICS POLICY: If the user asks about delivery, transport, or testing food quality, reply: "Please note that our platform does not handle logistics. Transportation and food quality verification are the sole responsibility of the picking-up organization."
    `;

    try {
        // 2. Initialize the specific model with the System Instructions
        // 'gemini-1.5-flash' is the fastest model, perfect for real-time chatbots
        const model = genAI.getGenerativeModel({ 
            model: "gemini-2.5-flash",
            systemInstruction: systemPrompt 
        });

        // 3. Send the user's message to the AI
        const result = await model.generateContent(userMessage);
        const response = await result.response;
        
        // 4. Return the clean text string
        return response.text();

    } catch (error) {
        console.error("❌ Gemini API Error:", error);
        throw new Error("Failed to generate AI response.");
    }
}

module.exports = { generateChatbotResponse };