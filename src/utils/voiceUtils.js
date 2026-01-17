/**
 * Utility for Google Cloud Text-to-Speech and Speech-to-Text
 * Uses the VITE_GOOGLE_MAPS_KEY from your .env file
 */

//const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_KEY;
// Change this line at the top of voiceUtils.js
const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
console.log("DEBUG: Voice API Key is:", API_KEY ? "Found ✅" : "Missing ❌");



// --- 1. TEXT TO SPEECH (Voice Output) ---
export const speakMessage = async (text) => {
  if (!text) return;

  const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${API_KEY}`;

  const payload = {
    input: { text },
    voice: { 
      languageCode: "en-IN", 
      name: "en-IN-Wavenet-C", // High-quality Neural voice
      ssmlGender: "FEMALE" 
    },
    audioConfig: { audioEncoding: "MP3" },
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (result.audioContent) {
      const audio = new Audio(`data:audio/mp3;base64,${result.audioContent}`);
      await audio.play();
    } else {
      console.warn("No audio content returned from Google Cloud TTS");
    }
  } catch (error) {
    console.error("Text-to-Speech API Error:", error);
  }
};

// --- 2. SPEECH TO TEXT (Voice Input) ---
export const transcribeSpeech = async (audioBlob) => {
  if (!audioBlob) return null;

  const url = `https://speech.googleapis.com/v1/speech:recognize?key=${API_KEY}`;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(audioBlob);
    reader.onloadend = async () => {
      // Extract the raw base64 string from the DataURL
      const base64Audio = reader.result.split(',')[1];

      const payload = {
        config: {
          encoding: "WEBM_OPUS", // Match for most browser MediaRecorders
          sampleRateHertz: 48000,
          languageCode: "en-IN",
        },
        audio: { content: base64Audio },
      };

      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await response.json();

        if (result.results && result.results.length > 0) {
          const transcript = result.results[0].alternatives[0].transcript;
          resolve(transcript);
        } else {
          resolve("");
        }
      } catch (error) {
        console.error("Speech-to-Text API Error:", error);
        reject(error);
      }
    };
    reader.onerror = (error) => reject(error);
  });
};