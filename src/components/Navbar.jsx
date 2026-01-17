import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm z-20 shrink-0">
      <Link to="/" className="text-xl font-bold text-blue-600 tracking-tight">
        SehatSaathi AI
      </Link>
      
      <Link 
        to="/donate" 
        className="flex items-center gap-2 rounded-full bg-red-50 border border-red-100 px-4 py-2 text-sm font-bold text-red-600 animate-pulse hover:bg-red-100 transition"
      >
        I want to donate <Heart size={16} fill="currentColor" />
      </Link>
    </header>
  );
}