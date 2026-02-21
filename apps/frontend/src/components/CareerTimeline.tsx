"use client";

import React from "react";

interface CareerItemProps {
  years: string;
  club: string;
  stats: string;
  isCurrent?: boolean;
}

export default function CareerTimeline({ items }: { items: CareerItemProps[] }) {
  return (
    <div className="flex flex-col gap-0 px-2">
      {items.map((item, index) => (
        <div key={index} className="flex gap-6">
          {/* Coluna da Linha Vertical */}
          <div className="flex flex-col items-center">
            <div className={`w-4 h-4 rounded-full border-4 ${
              item.isCurrent ? "bg-cv-green border-cv-green/20" : "bg-white border-gray-100"
            } z-10 shadow-sm`}></div>
            {index !== items.length - 1 && (
              <div className="w-[2px] h-20 bg-gray-100 -mt-1 -mb-1"></div>
            )}
          </div>

          {/* Informação do Clube */}
          <div className="pb-10">
            <span className={`text-[9px] font-black uppercase tracking-tighter ${
              item.isCurrent ? "text-cv-green" : "text-gray-400"
            }`}>
              {item.years}
            </span>
            <h4 className="font-black text-xs uppercase text-cv-dark mt-1 italic">
              {item.club}
            </h4>
            <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase">
              {item.stats}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}