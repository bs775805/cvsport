"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

export default function CompetitionHeader({ name }: { name: string }) {
  return (
    <div className="bg-black text-white rounded-xl p-3 mb-4 flex items-center justify-between border-l-4 border-cv-green">
      <h3 className="text-[10px] font-black uppercase tracking-widest">{name}</h3>
      <ChevronRight size={16} className="text-cv-green" />
    </div>
  );
}