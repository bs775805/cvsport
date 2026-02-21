"use client";

import React from "react";

const regions = [
  "Todas Regiões", "S. Vicente", "Santiago Sul", "Sal", "Fogo", "S. Nicolau"
];

export default function RegionFilters() {
  return (
    <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar mb-6">
      {regions.map((region, index) => (
        <button
          key={region}
          className={`whitespace-nowrap px-6 py-2 rounded-full text-[10px] font-black uppercase transition-all ${
            index === 0 
              ? "bg-cv-green text-black shadow-[0_4px_15px_rgba(0,255,0,0.3)]" 
              : "bg-white text-gray-400 border border-gray-100"
          }`}
        >
          {region}
        </button>
      ))}
    </div>
  );
}