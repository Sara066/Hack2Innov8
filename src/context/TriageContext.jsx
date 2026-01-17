// // import React, { createContext, useContext, useState, useEffect } from 'react';
// // import { triageSymptoms } from '../services/aiService';
// // import { useDoctors } from '../hooks/useDoctors';
// // import { db } from '../lib/firebase'; 
// // import { collection, getDocs } from 'firebase/firestore'; 

// // export const TriageContext = createContext(); 

// // export const TriageProvider = ({ children }) => {
// //   const [messages, setMessages] = useState([]);
// //   const [triageData, setTriageData] = useState(null);
// //   const [loading, setLoading] = useState(false);

// //   // 1. Corrected Hook Call: This is the ONLY one you need
// //   const { doctors, loading: loadingDocs } = useDoctors(
// //     triageData?.db_specialty?.trim(), 
// //     triageData?.preferred_gender || 'all'
// //   );

// //   // DEBUG: Confirms the connection to Firestore
// //   useEffect(() => {
// //     const checkDB = async () => {
// //       try {
// //         const querySnapshot = await getDocs(collection(db, "doctors"));
// //         console.log("🚀 DB CHECK: Doctors in Firestore:", querySnapshot.docs.map(doc => doc.data()));
// //       } catch (err) {
// //         console.error("❌ DB CHECK ERROR:", err);
// //       }
// //     };
// //     checkDB();
// //   }, []);

// //   // --- REMOVED THE DUPLICATE useDoctors CALL HERE ---

// //   const addMessage = (role, content, financialDistress = false) => {
// //     setMessages(prev => [
// //       ...prev,
// //       {
// //         role,
// //         content,
// //         financialDistress, 
// //         timestamp: new Date()
// //       }
// //     ]);
// //   };

// //   const handleTriage = async (userInput) => {
// //     setLoading(true);
// //     addMessage("user", userInput);

// //     const formattedHistory = messages.map(msg => ({
// //       role: msg.role === "user" ? "user" : "model",
// //       parts: [{ text: msg.content }], 
// //     }));

// //     try {
// //       const result = await triageSymptoms(userInput, formattedHistory);
// //       console.log("🤖 AI Response:", result);

// //       const aiResponseText = `${result.diagnosis}. ${result.advice}`;
// //       addMessage("model", aiResponseText, result.financial_distress || false);

// //       setTriageData(result);
// //     } catch (error) {
// //       console.error("Triage Logic Error:", error);
// //       addMessage("model", "I'm sorry, I had trouble processing that.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <TriageContext.Provider value={{
// //       messages,
// //       triageData,
// //       doctors,
// //       loading: loading || loadingDocs,
// //       handleTriage,
// //       addMessage,
// //       isEmergency: triageData?.db_specialty === "EMERGENCY"
// //     }}>
// //       {children}
// //     </TriageContext.Provider>
// //   );
// // };

// // export const useTriage = () => useContext(TriageContext);
// import React, { createContext, useContext, useState, useEffect } from 'react';
// import { triageSymptoms } from '../services/aiService';
// import { useDoctors } from '../hooks/useDoctors';
// import { db } from '../lib/firebase'; 
// import { collection, getDocs } from 'firebase/firestore'; 

// export const TriageContext = createContext(); 

// export const TriageProvider = ({ children }) => {
//   const [messages, setMessages] = useState([]);
//   const [triageData, setTriageData] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // 1. Hook Call: Listens for changes in db_specialty
//   const { doctors, loading: loadingDocs } = useDoctors(
//     triageData?.db_specialty?.trim(), 
//     triageData?.preferred_gender || 'all'
//   );

//   // 2. AUTOMATIC DOCTOR ANNOUNCEMENT
//   // When the database finds doctors, we push a message to the chat
//   useEffect(() => {
//     if (doctors && doctors.length > 0 && triageData) {
//       const doctorNames = doctors.map(d => `Dr. ${d.name} (${d.specialty})`).join(', ');
      
//       // Prevent duplicate announcements by checking if the last message already contains these doctors
//       setMessages(prev => {
//         const lastMsg = prev[prev.length - 1]?.content || "";
//         if (lastMsg.includes("Available Specialists:")) return prev;

//         return [
//           ...prev,
//           {
//             role: "model",
//             content: `✅ **Available Specialists Found in Pune:**\nI found ${doctors.length} specialists for you: ${doctorNames}. They are now pinned on your map.`,
//             timestamp: new Date()
//           }
//         ];
//       });
//     }
//   }, [doctors, triageData]);

//   const addMessage = (role, content, financialDistress = false) => {
//     setMessages(prev => [
//       ...prev,
//       {
//         role,
//         content,
//         financialDistress, 
//         timestamp: new Date()
//       }
//     ]);
//   };

//   const handleTriage = async (userInput) => {
//     setLoading(true);
//     addMessage("user", userInput);

//     const formattedHistory = messages.map(msg => ({
//       role: msg.role === "user" ? "user" : "model",
//       parts: [{ text: msg.content }], 
//     }));

//     try {
//       const result = await triageSymptoms(userInput, formattedHistory);
      
//       // FIX: Ensure the specialty is Capitalized for Firestore matching
//       // If AI returns "dentist", we need "Dentist"
//       const formattedSpecialty = result.db_specialty 
//         ? result.db_specialty.charAt(0).toUpperCase() + result.db_specialty.slice(1).toLowerCase()
//         : null;

//       const aiResponseText = `${result.diagnosis}. ${result.advice}`;
//       addMessage("model", aiResponseText, result.financial_distress || false);

//       // Store the formatted result to trigger the useDoctors hook
//       setTriageData({ ...result, db_specialty: formattedSpecialty });
      
//     } catch (error) {
//       console.error("Triage Logic Error:", error);
//       addMessage("model", "I'm sorry, I had trouble processing that.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <TriageContext.Provider value={{
//       messages,
//       triageData,
//       setTriageData, // Added so App.jsx can reset it
//       doctors,
//       loading: loading || loadingDocs,
//       handleTriage,
//       addMessage,
//       isEmergency: triageData?.db_specialty === "EMERGENCY"
//     }}>
//       {children}
//     </TriageContext.Provider>
//   );
// };

// export const useTriage = () => useContext(TriageContext);
import React, { createContext, useContext, useState, useEffect } from 'react';
import { triageSymptoms } from '../services/aiService';
import { useDoctors } from '../hooks/useDoctors';
import { db } from '../lib/firebase'; 
import { collection, getDocs } from 'firebase/firestore'; 

export const TriageContext = createContext(); 

export const TriageProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [triageData, setTriageData] = useState(null);
  const [loading, setLoading] = useState(false);

  // 1. Hook Call: Listens for changes in db_specialty to fetch from Firestore
  const { doctors, loading: loadingDocs } = useDoctors(
    triageData?.db_specialty?.trim(), 
    triageData?.preferred_gender || 'all'
  );

  // 2. AUTOMATIC DOCTOR ANNOUNCEMENT WITH CLICKABLE LINKS
  useEffect(() => {
    if (doctors && doctors.length > 0 && triageData) {
      // Clean the list and remove "Dr." duplicates for a cleaner display
      const uniqueDoctorNames = Array.from(new Set(doctors.map(d => d.name.replace(/^Dr\.\s+/i, ''))));

      setMessages(prev => {
        const lastMsg = prev[prev.length - 1]?.content || "";
        // Prevent duplicate announcements
        if (lastMsg.includes("✅ **Available Specialists Found:**")) return prev;

        // Generate the message with Markdown links [📍 View on Map](URL)
        // This format is picked up by renderMessage in ChatWindow.jsx
        const doctorLinks = uniqueDoctorNames.map(name => {
          const d = doctors.find(doc => doc.name.includes(name));
          // Constructing the Google Maps URL using latitude and longitude
          const mapUrl = `https://www.google.com/maps/search/?api=1&query=${d.lat},${d.lng}`;
          return `• Dr. ${name} — [📍 View on Map](${mapUrl})`;
        }).join('\n');

        return [
          ...prev,
          {
            role: "model",
            content: `✅ **Available Specialists Found:**\n${doctorLinks}\n\nYou can also see them pinned on the map to the right.`,
            timestamp: new Date()
          }
        ];
      });
    }
  }, [doctors, triageData]);

  const addMessage = (role, content, financialDistress = false) => {
    setMessages(prev => [
      ...prev,
      {
        role,
        content,
        financialDistress, 
        timestamp: new Date()
      }
    ]);
  };

  const handleTriage = async (userInput) => {
    setLoading(true);
    addMessage("user", userInput);

    const formattedHistory = messages.map(msg => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }], 
    }));

    try {
      const result = await triageSymptoms(userInput, formattedHistory);
      
      // Ensure the specialty is Capitalized for Firestore matching
      const formattedSpecialty = result.db_specialty 
        ? result.db_specialty.charAt(0).toUpperCase() + result.db_specialty.slice(1).toLowerCase()
        : null;

      const aiResponseText = `${result.diagnosis}. ${result.advice}`;
      addMessage("model", aiResponseText, result.financial_distress || false);

      // Store the formatted result to trigger the useDoctors hook above
      setTriageData({ ...result, db_specialty: formattedSpecialty });
      
    } catch (error) {
      console.error("Triage Logic Error:", error);
      addMessage("model", "I'm sorry, I had trouble processing that.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TriageContext.Provider value={{
      messages,
      triageData,
      setTriageData,
      doctors,
      loading: loading || loadingDocs,
      handleTriage,
      addMessage,
      isEmergency: triageData?.db_specialty === "EMERGENCY"
    }}>
      {children}
    </TriageContext.Provider>
  );
};

export const useTriage = () => useContext(TriageContext);