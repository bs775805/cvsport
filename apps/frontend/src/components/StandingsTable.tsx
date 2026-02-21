"use client";

import React from "react";

const teams = [
  { pos: 1, name: "CS Mindelense", j: 10, gm: 21, pts: 23, leader: true },
  { pos: 2, name: "Sporting CP", j: 10, gm: 18, pts: 21 },
  { pos: 3, name: "Académica", j: 10, gm: 19, pts: 20 },
  { pos: 4, name: "Boavista FC", j: 10, gm: 15, pts: 18 },
  { pos: 5, name: "FC Derby", j: 10, gm: 12, pts: 16 },
];

export default function StandingsTable() {
  return (
    <div className="bg-[#121212] rounded-[2.5rem] p-6 shadow-2xl border border-white/5 relative overflow-hidden">
      {/* Cabeçalho da Tabela Interna */}
      <div className="flex items-center justify-between mb-8 px-2">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-6 bg-cv-green rounded-full"></div>
          <h3 className="font-black text-xs uppercase tracking-widest text-white">Campeonato Nacional</h3>
        </div>
        <span className="text-[9px] font-black uppercase text-cv-green bg-cv-green/10 px-3 py-1 rounded-lg border border-cv-green/20">
          Época 24/25
        </span>
      </div>

      {/* Tabela Real */}
      <div className="w-full">
        {/* Header Colunas */}
        <div className="flex items-center text-[9px] font-black uppercase text-gray-500 mb-4 px-4">
          <div className="w-8">#</div>
          <div className="flex-1">Equipa</div>
          <div className="w-8 text-center">J</div>
          <div className="w-8 text-center">GM</div>
          <div className="w-10 text-right text-cv-green">PTS</div>
        </div>

        {/* Linhas da Tabela */}
        <div className="flex flex-col gap-2">
          {teams.map((team) => (
            <div 
              key={team.pos}
              className={`flex items-center p-4 rounded-2xl transition-all ${
                team.leader ? "bg-white/5 border border-white/10" : "hover:bg-white/5"
              }`}
            >
              {/* Posição */}
              <div className="w-8">
                <span className={`flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-black ${
                  team.leader ? "bg-cv-green text-black" : "text-gray-500 border border-white/10"
                }`}>
                  {team.pos}
                </span>
              </div>

              {/* Logo e Nome */}
              <div className="flex-1 flex items-center gap-3">
                <div className="w-7 h-7 bg-white/10 rounded-lg flex items-center justify-center text-[7px] text-gray-500 font-bold uppercase">Logo</div>
                <span className="text-xs font-bold text-white uppercase italic tracking-tight">{team.name}</span>
              </div>

              {/* Dados */}
              <div className="w-8 text-center text-[11px] font-bold text-gray-400">{team.j}</div>
              <div className="w-8 text-center text-[11px] font-bold text-gray-400">{team.gm}</div>
              <div className="w-10 text-right text-sm font-black italic text-white">{team.pts}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Legenda */}
      <div className="mt-8 pt-6 border-t border-white/5 px-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-cv-green rounded-full shadow-[0_0_8px_#00FF00]"></div>
          <span className="text-[9px] font-bold uppercase text-gray-500 tracking-tighter">Fase de Qualificação de Campeão</span>
        </div>
      </div>
    </div>
  );
}