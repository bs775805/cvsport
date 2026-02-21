"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import api from "@/lib/api";
import { Loader2, Trophy } from "lucide-react";

export default function TablesPage() {
  const [competitions, setCompetitions] = useState<any[]>([]);
  const [standings, setStandings] = useState<any[]>([]);
  const [selectedComp, setSelectedComp] = useState<string>("");
  const [loading, setLoading] = useState(true);

  // 1. Carrega as competições disponíveis
  useEffect(() => {
    async function loadData() {
      try {
        const resComp = await api.get("/competitions");
        const comps = resComp.data.data;
        setCompetitions(comps);
        if (comps.length > 0) setSelectedComp(comps[0].id);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // 2. Carrega a classificação quando muda a competição selecionada
  useEffect(() => {
    async function loadStandings() {
      if (!selectedComp) return;
      try {
        const res = await api.get(`/standings/${selectedComp}`);
        setStandings(res.data.data);
      } catch (err) {
        console.error(err);
      }
    }
    loadStandings();
  }, [selectedComp]);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center text-cv-green font-black animate-pulse">
      CARREGANDO CLASSIFICAÇÕES...
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--color-cv-light)] pb-24">
      <Header />
      <main className="container mx-auto px-4 py-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black italic uppercase text-cv-dark">Tabelas</h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cabo Verde • Época 24/25</p>
        </div>

        {/* Seleção de Competição (Pills) */}
        <div className="flex gap-2 overflow-x-auto pb-6 no-scrollbar">
          {competitions.map((comp) => (
            <button
              key={comp.id}
              onClick={() => setSelectedComp(comp.id)}
              className={`px-6 py-2 rounded-full text-[10px] font-black uppercase transition-all whitespace-nowrap ${
                selectedComp === comp.id ? "bg-black text-white shadow-lg" : "bg-white text-gray-400 border border-gray-100"
              }`}
            >
              {comp.name}
            </button>
          ))}
        </div>

        {/* Tabela Dark Mode */}
        <div className="bg-[#121212] rounded-[2.5rem] p-6 shadow-2xl border border-white/5">
          <div className="flex items-center text-[9px] font-black uppercase text-gray-500 mb-6 px-4">
            <div className="w-8">#</div>
            <div className="flex-1">Equipa</div>
            <div className="w-8 text-center">J</div>
            <div className="w-8 text-center">GM</div>
            <div className="w-10 text-right text-cv-green">PTS</div>
          </div>

          <div className="flex flex-col gap-2">
            {standings.length > 0 ? standings.map((row, index) => (
              <div key={row.id} className={`flex items-center p-4 rounded-2xl ${index === 0 ? "bg-white/5 border border-white/10" : ""}`}>
                <div className="w-8">
                  <span className={`flex items-center justify-center w-6 h-6 rounded-full text-[10px] font-black ${index === 0 ? "bg-cv-green text-black" : "text-gray-500 border border-white/10"}`}>
                    {index + 1}
                  </span>
                </div>
                <div className="flex-1 font-bold text-white uppercase italic text-xs tracking-tight">{row.team.name}</div>
                <div className="w-8 text-center text-[11px] font-bold text-gray-400">{row.played}</div>
                <div className="w-8 text-center text-[11px] font-bold text-gray-400">{row.goalsFor}</div>
                <div className="w-10 text-right text-sm font-black text-white italic">{row.points}</div>
              </div>
            )) : (
              <div className="text-center py-10 text-gray-600 text-[10px] font-bold uppercase italic">
                Nenhum dado disponível para esta liga
              </div>
            )}
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}