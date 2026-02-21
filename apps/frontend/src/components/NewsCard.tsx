"use client";

import React from "react";
import { Clock, ChevronRight } from "lucide-react";

interface NewsCardProps {
  title: string;
  time: string;
  category?: string;
  isFeatured?: boolean;
}

export default function NewsCard({ title, time, category, isFeatured }: NewsCardProps) {
  if (isFeatured) {
    return (
      <div className="relative w-full h-64 bg-cv-dark rounded-[2rem] overflow-hidden mb-8 group cursor-pointer shadow-xl">
        {/* Placeholder para Imagem */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-cv-gray flex items-center justify-center text-cv-light/10 font-black text-4xl italic">
          CVSPORTS MEDIA
        </div>
        
        <div className="absolute bottom-0 left-0 p-6 z-20">
          <span className="bg-cv-green text-black text-[9px] font-black uppercase px-2 py-1 rounded-md mb-3 inline-block">
            Destaque
          </span>
          <h2 className="text-white font-bold text-lg leading-tight mb-2 group-hover:text-cv-green transition-colors">
            {title}
          </h2>
          <div className="flex items-center gap-2 text-cv-light/50 text-[10px] uppercase font-bold">
            <Clock size={12} />
            {time}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-4 mb-4 flex gap-4 shadow-sm border border-gray-50 hover:border-cv-green/30 transition-all cursor-pointer group">
      {/* Miniatura */}
      <div className="w-20 h-20 bg-gray-100 rounded-2xl flex-shrink-0 flex items-center justify-center text-[8px] text-gray-300 font-bold uppercase">
        Media
      </div>
      
      {/* Conteúdo */}
      <div className="flex flex-col justify-center flex-1">
        <h3 className="font-bold text-sm text-cv-dark leading-tight mb-2 group-hover:text-cv-green-dark">
          {title}
        </h3>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-gray-400 font-bold uppercase">{time}</span>
          <ChevronRight size={14} className="text-gray-300 group-hover:text-cv-green" />
        </div>
      </div>
    </div>
  );
}