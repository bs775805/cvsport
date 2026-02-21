"use client";

import React from "react";

const days = [
  { label: "SEG", day: "12" },
  { label: "TER", day: "13" },
  { label: "QUA", day: "14", active: true },
  { label: "QUI", day: "15" },
  { label: "SEX", day: "16" },
  { label: "SÁB", day: "17" },
  { label: "DOM", day: "18" },
];

export default function DateSelector() {
  return (
    <div className="flex justify-between items-center bg-white/50 p-2 rounded-[2rem] mb-8 border border-gray-100">
      {days.map((item) => (
        <button
          key={item.day}
          className={`flex flex-col items-center justify-center w-12 h-16 rounded-2xl transition-all ${
            item.active 
              ? "bg-black text-white shadow-xl scale-110" 
              : "text-gray-400 hover:bg-white"
          }`}
        >
          <span className="text-[8px] font-bold mb-1">{item.label}</span>
          <span className="text-lg font-black italic">{item.day}</span>
          {item.active && <div className="w-1 h-1 bg-cv-green rounded-full mt-1"></div>}
        </button>
      ))}
    </div>
  );
}