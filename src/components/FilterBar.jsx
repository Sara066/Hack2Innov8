import React from 'react';

export default function FilterBar({ selectedGender, onGenderChange }) {
  const options = ['all', 'male', 'female'];

  return (
    <div className="absolute top-16 left-4 z-10 flex gap-2 bg-white/90 backdrop-blur-md p-1.5 rounded-xl shadow-lg border border-gray-100">
      {options.map((gender) => (
        <button
          key={gender}
          onClick={() => onGenderChange(gender)}
          className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
            selectedGender === gender
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-gray-500 hover:bg-gray-100'
          }`}
        >
          {gender}
        </button>
      ))}
    </div>
  );
}