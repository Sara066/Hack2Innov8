import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY); 

export const triageSymptoms = async (userMsg, chatHistory = []) => {
  try {
    const model = genAI.getGenerativeModel({ 
      model: "gemini-3-flash-preview", // Stable version
      generationConfig: { responseMimeType: "application/json" } 
    });

    const chat = model.startChat({
      history: chatHistory,
    });

    const prompt = `
      You are a Medical Triage Assistant for SehatSaathi.
      
      STRICT INSTRUCTIONS:
      1. ANALYZE: Identify the issue based on symptoms and previous context.
      2. CLASSIFY: Map to EXACTLY one: [Dentist, Orthopedist, General Physician, Gynecologist].
      3. EMERGENCY: If symptoms include chest pain or stroke signs, set db_specialty to "EMERGENCY".
      4. LANGUAGE: Reply in the SAME LANGUAGE the user used.
      5. FINANCIAL: If user mentions money/cost concerns, set "financial_distress" to true.
      6. DISCLAIMER: Always include a short medical disclaimer at the end of 'advice'.

      NEW USER MESSAGE: "${userMsg}"

      RESPONSE FORMAT (STRICT JSON ONLY):
      {
        "db_specialty": "Mapped key or EMERGENCY",
        "preferred_gender": "male/female/all",
        "diagnosis": "Summary in user's language",
        "advice": "Steps + Disclaimer",
        "urgency": "High/Medium/Low",
        "financial_distress": true
      }
    `;

    const result = await chat.sendMessage(prompt);
    let text = result.response.text();

    // Remove markdown backticks if AI accidentally includes them
    text = text.replace(/```json|```/g, "").trim(); 
    
    return JSON.parse(text);

  } catch (error) {
    console.error("Gemini Service Error:", error);
    return {
       db_specialty: "General Physician",
       preferred_gender: "all",
      diagnosis: "I'm having trouble analyzing that.",
       advice: "Please consult a doctor. Disclaimer: Not medical advice.",
      urgency: "Medium",
      financial_distress: false
    };
  }
};
// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_KEY); 

// export const triageSymptoms = async (userMsg, chatHistory = []) => {
//   try {
//     const model = genAI.getGenerativeModel({ 
//       model: "gemini-1.5-flash", // Updated to currently available stable model
//       generationConfig: { responseMimeType: "application/json" } 
//     });

//     const chat = model.startChat({
//       history: chatHistory,
//     });

//     const prompt = `
//       You are a Medical Triage Assistant for SehatSaathi in Pune.
      
//       STRICT INSTRUCTIONS:
//       1. ANALYZE: Identify the issue based on symptoms and previous context.
//       2. CLASSIFY: Map to EXACTLY one of these supported specialties: 
//          - "General Physician" (for fever, cough, flu, general pain)
//          - "Dentist" (for toothache, gums, oral issues)
//          - "Cardiologist" (for heart-related issues, palpitations)
//          - "Dermatologist" (for skin rashes, acne, hair issues)
//          - "Orthopedic" (for bone, joint, or muscle pain)
//          - "EMERGENCY" (for life-threatening signs like severe chest pain, breathing difficulty, or stroke symptoms)
      
//       3. FORMATTING: Use the EXACT strings above for "db_specialty".
//       4. LANGUAGE: Reply in the SAME LANGUAGE the user used.
//       5. FINANCIAL: If the user mentions money, cost, expense, or being poor, set "financial_distress" to true.
//       6. DISCLAIMER: Always include: "Disclaimer: I am an AI, not a doctor. Seek professional help."

//       NEW USER MESSAGE: "${userMsg}"

//       RESPONSE FORMAT (STRICT JSON ONLY):
//       {
//         "db_specialty": "Exact Specialty Name or EMERGENCY",
//         "preferred_gender": "male/female/all",
//         "diagnosis": "Short summary in user's language",
//         "advice": "Steps to take + Disclaimer",
//         "urgency": "High/Medium/Low",
//         "financial_distress": boolean
//       }
//     `;

//     const result = await chat.sendMessage(prompt);
//     let text = result.response.text();

//     // Remove markdown backticks if AI accidentally includes them
//     text = text.replace(/```json|```/g, "").trim(); 
    
//     return JSON.parse(text);

//   } catch (error) {
//     console.error("Gemini Service Error:", error);
//     return {
//       db_specialty: "General Physician",
//       preferred_gender: "all",
//       diagnosis: "I'm having trouble analyzing that.",
//       advice: "Please consult a doctor. Disclaimer: Not medical advice.",
//       urgency: "Medium",
//       financial_distress: false
//     };
//   }
// };