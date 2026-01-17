import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Phone, 
  Globe, 
  Landmark, 
  HeartPulse, 
  ShieldCheck, 
  ExternalLink 
} from 'lucide-react';

const resources = [
  { 
    category: 'Govt Scheme', 
    name: 'PM-JAY (Ayushman Bharat)', 
    desc: 'National health insurance for low-income families covering secondary and tertiary care.', 
    phone: '14555', 
    link: 'https://nha.gov.in/',
    icon: <ShieldCheck className="text-blue-600" size={20} />
  },
  { 
    category: 'Govt Scheme', 
    name: 'MJPJAY (Maharashtra)', 
    desc: 'Cashless treatment for 996 specific procedures in empanelled hospitals across the state.', 
    phone: '155388', 
    link: 'https://www.jeevandayee.gov.in/',
    icon: <Landmark className="text-blue-600" size={20} />
  },
  { 
    category: 'NGO', 
    name: 'Sanjeevan Mobile Medical', 
    desc: 'Mobile clinics providing primary healthcare to Pune’s urban slums and underserved rural areas.', 
    phone: '020-24451122', 
    link: '#',
    icon: <HeartPulse className="text-green-600" size={20} />
  },
  { 
    category: 'NGO', 
    name: 'Helping Hands Foundation', 
    desc: 'Emergency financial support for pediatric cancer patients and critical cardiac surgeries.', 
    phone: '+91 98213 21232', 
    link: 'https://www.helpinghandsindia.in/',
    icon: <HeartPulse className="text-green-600" size={20} />
  },
  { 
    category: 'NGO', 
    name: 'Ketto / Milaap', 
    desc: 'Crowdfunding platforms and resources for raising funds for medical emergencies.', 
    phone: 'N/A', 
    link: 'https://www.ketto.org/',
    icon: <HeartPulse className="text-green-600" size={20} />
  }
];

export default function FinancialAid() {
  const navigate = useNavigate();

  return (
    /* Changed min-h-screen to h-full and added overflow-y-auto to ensure scrolling works */
    <div className="h-full w-full bg-slate-50 font-sans overflow-y-auto selection:bg-blue-100">
      <div className="max-w-5xl mx-auto px-6 py-12">
        
        {/* Navigation Header */}
        <div className="flex items-center justify-between mb-12">
          <button 
            onClick={() => navigate('/')}
            className="group flex items-center gap-2 text-slate-500 hover:text-blue-600 font-medium transition-all"
          >
            <div className="p-2 rounded-full group-hover:bg-blue-50 transition-all">
              <ArrowLeft size={20} />
            </div>
            Back to Triage
          </button>
          
          <div className="hidden md:flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Pune Resource Directory
          </div>
        </div>

        {/* Hero Section */}
        <header className="mb-16 border-l-4 border-blue-600 pl-6">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Financial Medical <span className="text-blue-600">Assistance</span>
          </h1>
          <p className="text-lg text-slate-600 mt-3 max-w-2xl leading-relaxed">
            Verified healthcare schemes and organizations supporting patients in Pune. 
          </p>
        </header>

        {/* Resource Grid */}
        <div className="grid gap-8 md:grid-cols-2 pb-20">
          {resources.map((item, idx) => (
            <div 
              key={idx} 
              className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className={`p-3 rounded-2xl ${item.category === 'NGO' ? 'bg-green-50' : 'bg-blue-50'}`}>
                    {item.icon}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border ${
                    item.category === 'NGO' 
                      ? 'bg-green-50 text-green-700 border-green-100' 
                      : 'bg-blue-50 text-blue-700 border-blue-100'
                  }`}>
                    {item.category}
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-700 transition-colors">
                  {item.name}
                </h3>
                <p className="text-slate-600 mt-3 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
              
              <div className="mt-8 flex items-center gap-4 border-t border-slate-50 pt-6">
                <a 
                  href={item.phone !== 'N/A' ? `tel:${item.phone}` : '#'} 
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all active:scale-95 ${
                    item.phone === 'N/A' 
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <Phone size={16} className={item.phone === 'N/A' ? 'text-gray-300' : 'text-slate-400'} /> 
                  {item.phone === 'N/A' ? 'No Phone' : 'Call Now'}
                </a>
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-900 hover:bg-blue-600 text-white py-3 rounded-xl font-bold text-sm shadow-lg shadow-slate-200 transition-all active:scale-95"
                >
                   Website <ExternalLink size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}