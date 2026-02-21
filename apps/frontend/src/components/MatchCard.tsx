"use client";

import React from "react";
import Link from "next/link";

interface MatchCardProps {
  homeTeam: { id: string; name: string };
  awayTeam: { id: string; name: string };
  homeScore: number;
  awayScore: number;
  isLive?: boolean;
  status?: string;
}

export default function MatchCard({ homeTeam, awayTeam, homeScore, awayScore, isLive, status }: MatchCardProps) {
  return (
    <div className="bg-white rounded-2xl p-4 mb-3 flex items-center justify-between shadow-sm border border-gray-50">
      <div className="flex flex-col gap-2 flex-1">
        <Link href={`/equipa/${homeTeam.id}`} className="flex items-center gap-3 hover:text-cv-green transition-colors">
          <div className="w-5 h-5 bg-gray-100 rounded-md flex items-center justify-center text-[8px] text-gray-400 font-black">L</div>
          <span className="font-bold text-sm text-cv-dark uppercase italic">{homeTeam.name}</span>
        </Link>
        <Link href={`/equipa/${awayTeam.id}`} className="flex items-center gap-3 hover:text-cv-green transition-colors">
          <div className="w-5 h-5 bg-gray-100 rounded-md flex items-center justify-center text-[8px] text-gray-400 font-black">L</div>
          <span className="font-bold text-sm text-cv-dark uppercase italic">{awayTeam.name}</span>
        </Link>
      </div>
      <div className="flex flex-col items-center gap-2 px-4">
        <span className={`font-black text-sm ${isLive ? 'text-cv-green-dark' : 'text-cv-dark'}`}>{homeScore}</span>
        <span className={`font-black text-sm ${isLive ? 'text-cv-green-dark' : 'text-cv-dark'}`}>{awayScore}</span>
      </div>
      <div className="flex items-center justify-center min-w-[50px]">
        <div className={`px-2 py-1.5 rounded-lg flex flex-col items-center justify-center ${isLive ? 'bg-cv-green/10 border border-cv-green/20' : 'bg-gray-50 border border-gray-100'}`}>
          <span className={`text-[10px] font-black italic ${isLive ? 'text-cv-green-dark' : 'text-gray-400'}`}>{status}</span>
        </div>
      </div>
    </div>
  );
}