import React, { useState, useEffect, useContext } from 'react';
import { Routes, Route } from 'react-router-dom';

// Component Imports
import ChatWindow from './components/ChatWindow';
import MapView from './components/MapView';
import FilterBar from './components/FilterBar';
import { EmergencyAlert } from './components/EmergencyAlert';
import FinancialAid from './components/FinancialAid';
import Donate from './components/Donate';
import Navbar from './components/Navbar'; 

// --- LOGIC IMPORTS ---
// We pull the shared AI and Triage state from the Context
import { TriageContext } from './context/TriageContext';
import { useDoctors } from './hooks/useDoctors';

export default function App() {
  // --- UI STATE ---
  const [genderFilter, setGenderFilter] = useState('all');

  // --- SARA'S MERGED LOGIC (CONTEXT) ---
  // We extract the shared state and handlers from the TriageProvider
  const { 
    messages, 
    handleTriage, 
    loading, 
    triageData, 
    setTriageData 
  } = useContext(TriageContext);

  // --- DATABASE LOGIC ---
  // This hook listens to Firestore and triggers whenever triageData.db_specialty changes
  const { doctors, loading: dbLoading } = useDoctors(
    triageData?.db_specialty, 
    genderFilter 
  );

  // Effect to handle console logging or minor UI syncs when doctors are found
  useEffect(() => {
    if (doctors.length > 0 && triageData) {
      console.log(`Found ${doctors.length} specialists for ${triageData.db_specialty}`);
    }
  }, [doctors, triageData]);

  // --- EMERGENCY OVERRIDE ---
  // If AI detects an emergency, we block the standard UI for the alert
  if (triageData?.db_specialty === "EMERGENCY") {
    return <EmergencyAlert onCancel={() => setTriageData(null)} />;
  }

  return (
    <div className="flex h-screen w-screen flex-col bg-gray-50 overflow-hidden font-sans text-slate-900">
      {/* Integrated Navbar stays at the top across all routes */}
      <Navbar /> 

      <Routes>
        {/* HOME PAGE: Chat & Map Interface */}
        <Route path="/" element={
          <div className="flex flex-1 overflow-hidden">
            
            {/* Left Column: Chat Window hooked to Context */}
            <section className="w-1/3 border-r bg-white shadow-xl z-10 flex flex-col">
              <ChatWindow 
                messages={messages} 
                onSendMessage={handleTriage} // Correctly linked to Context handler
                isLoading={loading}
              />
            </section>

            {/* Right Column: Map Container */}
            <section className="relative flex-1 bg-slate-100 overflow-hidden">
              
              {/* Floating UI: Pune Badge & Filters */}
              <div className="absolute top-4 left-4 z-20 flex flex-col gap-3">
                <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-lg border border-gray-100 w-fit">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">
                    Hyper-Local: Pune
                  </span>
                </div>

                <FilterBar
                  selectedGender={genderFilter}
                  onGenderChange={setGenderFilter}
                />
              </div>

              {/* Map View: Automatically updates when useDoctors hook finds results */}
              <div className="absolute inset-0 z-0">
                <MapView 
                  doctors={doctors} 
                  loading={dbLoading}
                  genderFilter={genderFilter} 
                />
              </div>
            </section>
          </div>
        } />

        {/* ADDITIONAL FEATURE ROUTES */}
        <Route path="/financial-aid" element={<FinancialAid />} />
        <Route path="/donate" element={<Donate />} />
      </Routes>
    </div>
  );
}