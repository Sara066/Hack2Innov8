// import React, { useContext, useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Send, User, Bot, Loader2 } from "lucide-react";
// import { TriageContext } from "../context/TriageContext";

// export default function ChatWindow() {
//   const { messages, loading, handleTriage } = useContext(TriageContext);
//   const [input, setInput] = useState("");
//   const navigate = useNavigate();
//   const scrollRef = useRef(null);

//   useEffect(() => {
//     scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages, loading]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!input.trim() || loading) return;

//     const textToSend = input;
//     setInput(""); 
//     await handleTriage(textToSend);
//   };

//   return (
//     <div className="flex flex-col h-full w-full bg-white shadow-inner">
//       <div className="flex-1 overflow-y-auto p-4 space-y-6">
//         {messages.map((msg, index) => (
//           <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
//             <div className={`flex max-w-[85%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
//               <div className={`mt-1 p-2 rounded-full h-fit ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
//                 {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
//               </div>

//               <div className={`p-4 rounded-2xl shadow-sm ${
//                 msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-50 border border-gray-100'
//               }`}>
//                 <div className="text-sm leading-relaxed whitespace-pre-wrap">
//                   {msg.content}
//                 </div>

//                 {/* Conditional Financial Aid Button */}
//                 {msg.role === 'model' && msg.financialDistress && (
//                   <div className="mt-4 pt-4 border-t border-gray-200">
//                     <button 
//                       onClick={() => navigate('/financial-aid')}
//                       className="w-full py-2 bg-blue-700 text-white rounded-lg text-xs font-bold hover:bg-blue-800 transition"
//                     >
//                       View Pune NGOs & Schemes
//                     </button>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         ))}
//         <div ref={scrollRef} />
//       </div>

//       <form onSubmit={handleSubmit} className="p-4 border-t bg-slate-50">
//         <div className="relative flex items-center">
//           <input
//             type="text"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             disabled={loading}
//             placeholder="Describe symptoms..."
//             className="w-full p-3 pr-24 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500"
//           />
//           <button type="submit" disabled={loading} className="absolute right-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold">
//             {loading ? <Loader2 className="animate-spin" size={14} /> : "Send"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }
import React, { useContext, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Send, User, Bot, Loader2, Volume2, Mic, Square } from "lucide-react";
import { TriageContext } from "../context/TriageContext";
import { speakMessage, transcribeSpeech } from '../utils/voiceUtils';

export default function ChatWindow() {
  const { messages, loading, handleTriage } = useContext(TriageContext);
  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const navigate = useNavigate();
  const scrollRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const textToSend = input;
    setInput("");
    await handleTriage(textToSend);
  };

  // --- VOICE INPUT LOGIC ---
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Using 'audio/webm;codecs=opus' for better Google Cloud compatibility
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'audio/webm;codecs=opus' });
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = async () => {
        // --- DEBUG LOGS START ---
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm;codecs=opus' });
        console.log("🎤 Audio captured. Size:", audioBlob.size, "bytes");

        if (audioBlob.size > 100) { // Check if we actually got significant audio data
          console.log("📡 Sending to Google Cloud Speech-to-Text...");
          const text = await transcribeSpeech(audioBlob);
          
          if (text) {
            console.log("✅ Transcript received:", text);
            setInput(text);
          } else {
            console.warn("⚠️ Google returned an empty transcript. Check microphone volume or API key permissions.");
          }
        } else {
          console.error("❌ No audio data recorded. Check if another app is using your mic.");
        }
        // --- DEBUG LOGS END ---
        
        setIsRecording(false);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone access denied:", err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const renderMessage = (text) => {
    if (!text) return null;
    const parts = text.split(/(\[.*?\]\(.*?\))/g);
    
    return parts.map((part, index) => {
      const match = part.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        return (
          <a
            key={index}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold border border-blue-200 hover:bg-blue-200 transition-all shadow-sm"
          >
            {match[1]}
          </a>
        );
      }
      return <span key={index} className="whitespace-pre-wrap">{part}</span>;
    });
  };

  return (
    <div className="flex flex-col h-full w-full bg-white shadow-inner">
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[85%] gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`mt-1 p-2 rounded-full h-fit ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
              </div>

              <div className={`p-4 rounded-2xl shadow-sm relative ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none' 
                  : 'bg-gray-50 text-gray-800 rounded-tl-none border border-gray-100'
              }`}>
                <div className="text-sm leading-relaxed">
                  {renderMessage(msg.content || msg.text)}
                </div>

                {msg.role === 'model' && (
                  <button 
                    onClick={() => speakMessage(msg.content || msg.text)}
                    className="absolute -right-8 top-1 p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                    title="Listen to response"
                  >
                    <Volume2 size={16} />
                  </button>
                )}

                {msg.role === 'model' && msg.financialDistress && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <button 
                      onClick={() => navigate('/financial-aid')}
                      className="w-full py-2.5 bg-blue-700 text-white rounded-xl text-xs font-bold hover:bg-blue-800 transition"
                    >
                      View Pune NGOs & Schemes
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start items-center gap-3 animate-pulse">
             <div className="bg-gray-50 text-gray-500 text-xs p-3 rounded-xl border border-gray-100 italic">
               SehatSaathi is analyzing your symptoms...
             </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t bg-slate-50/50">
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={isRecording ? stopRecording : startRecording}
            className={`p-3 rounded-xl transition-all ${
              isRecording ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isRecording ? <Square size={20} fill="currentColor" /> : <Mic size={20} />}
          </button>

          <div className="relative flex-1">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder={isRecording ? "Listening..." : "Describe symptoms..."}
              className="w-full p-3 pr-12 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 bg-white outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="absolute right-2 top-1.5 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all disabled:bg-gray-300"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}