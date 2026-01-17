import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import for navigation
import { Heart, ExternalLink, ArrowLeft } from 'lucide-react';

export default function Donate() {
  const navigate = useNavigate(); // Initialize the navigation function

  return (
    <div className="min-h-screen bg-white p-8 flex flex-col items-center font-sans">
      <div className="max-w-2xl w-full">
        
        {/* --- NEW: Back to Financial Aid Button --- */}
        <button 
          onClick={() => navigate('/financial-aid')}
          className="flex items-center gap-2 text-green-700 font-semibold mb-8 hover:text-green-800 transition-colors"
        >
          <ArrowLeft size={18} /> Back to Financial Aid
        </button>

        <div className="text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
            <Heart fill="currentColor" size={32} />
          </div>
          
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Support Local Healthcare</h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            SehatSaathi connects users to life-saving NGOs. You can help keep these services running by donating directly to our verified partners.
          </p>

          <div className="space-y-4">
            {['Sanjeevan Medical', 'Helping Hands', 'Milaap Pune Relief'].map((ngo) => (
              <div key={ngo} className="flex items-center justify-between p-5 border rounded-2xl hover:border-green-500 transition-colors group">
                <span className="font-bold text-slate-800">{ngo}</span>
                <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-2 rounded-full font-bold hover:bg-green-700 shadow-lg shadow-green-100 transition">
                  Donate Now <ExternalLink size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}