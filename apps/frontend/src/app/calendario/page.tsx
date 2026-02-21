"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import api from "@/lib/api";
import { Bell, MapPin, Loader2, CalendarX, Clock } from "lucide-react";
import { format, parseISO } from "date-fns";
import { pt } from "date-fns/locale";
import Link from "next/link";

function CalendarContent() {
  const searchParams = useSearchParams();
  const dateParam = searchParams.get("date");
  
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const displayDate = dateParam ? parseISO(dateParam) : new Date();

  useEffect(() => {
    async function fetchMatches() {
      setLoading(true);
      try {
        const formattedDate = format(displayDate, "yyyy-MM-dd");
        const response = await api.get(`/matches?date=${formattedDate}`);
        setMatches(response.data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchMatches();
  }, [dateParam]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] pb-32">
      <Header />

      <main className="container mx-auto px-5 py-8">
        {/* Cabeçalho da Página */}
        <div className="flex flex-col items-center mb-10">
          <h1 className="text-4xl font-black italic uppercase text-cv-dark tracking-tighter mb-3">
            Jogos
          </h1>
          <div className="bg-white px-6 py-2.5 rounded-full shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="w-2 h-2 bg-cv-green rounded-full animate-pulse"></div>
            <p className="text-[11px] font-black text-cv-dark uppercase tracking-[0.1em]">
              {format(displayDate, "dd 'de' MMMM 'de' yyyy", { locale: pt })}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <Loader2 className="text-cv-green animate-spin mb-4" size={40} />
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest italic">Sincronizando Calendário...</p>
          </div>
        ) : matches.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 max-w-2xl mx-auto">
            {matches.map((match: any) => (
              <div key={match.id} className="bg-white rounded-[2.5rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 group hover:border-cv-green/20 transition-all duration-300">
                
                {/* Topo do Card: Hora e Liga */}
                <div className="flex justify-between items-center mb-8 px-2">
                  <div className="flex items-center gap-2.5">
                    <div className="bg-cv-dark text-white px-3 py-1.5 rounded-xl flex items-center gap-2">
                      <Clock size={12} className="text-cv-green" />
                      <span className="text-xs font-black italic">
                        {format(new Date(match.matchDate), "HH:mm")}
                      </span>
                    </div>
                    <span className="text-[9px] font-black uppercase text-gray-400 tracking-tighter bg-gray-50 px-3 py-1.5 rounded-xl border border-gray-100">
                      {match.competition.name}
                    </span>
                  </div>
                  <button className="text-gray-200 hover:text-cv-green transition-colors">
                    <Bell size={20} />
                  </button>
                </div>

                {/* Centro: Confronto Principal */}
                <div className="flex items-center justify-between mb-8">
                  {/* Equipa Casa */}
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-20 h-20 bg-gray-50 rounded-[2rem] mb-4 flex items-center justify-center border border-gray-100 shadow-inner group-hover:scale-105 transition-transform">
                       <span className="text-[9px] font-black text-gray-300 italic uppercase">Logo</span>
                    </div>
                    <span className="font-black text-sm uppercase text-cv-dark text-center leading-tight tracking-tight">
                      {match.homeTeam.name}
                    </span>
                  </div>
                  
                  {/* VS */}
                  <div className="px-4 flex flex-col items-center">
                     <div className="text-[10px] font-black text-gray-200 italic bg-gray-50 w-10 h-10 rounded-full flex items-center justify-center border border-gray-100">VS</div>
                  </div>

                  {/* Equipa Fora */}
                  <div className="flex flex-col items-center flex-1">
                    <div className="w-20 h-20 bg-gray-50 rounded-[2rem] mb-4 flex items-center justify-center border border-gray-100 shadow-inner group-hover:scale-105 transition-transform">
                       <span className="text-[9px] font-black text-gray-300 italic uppercase">Logo</span>
                    </div>
                    <span className="font-black text-sm uppercase text-cv-dark text-center leading-tight tracking-tight">
                      {match.awayTeam.name}
                    </span>
                  </div>
                </div>

                {/* Rodapé: Local e Botão */}
                <div className="flex items-center justify-between pt-6 border-t border-dashed border-gray-100 px-2">
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin size={14} className="text-cv-green" />
                    <span className="text-[10px] font-bold uppercase tracking-tight truncate max-w-[150px]">
                      {match.homeTeam.stadium || 'Estádio a definir'}
                    </span>
                  </div>
                  <button className="bg-cv-green text-black px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-[0_5px_15px_rgba(0,255,0,0.2)] hover:scale-105 transition-all">
                    Lembrete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-[3.5rem] border-2 border-dashed border-gray-200 shadow-inner mx-4">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 border border-gray-100">
               <CalendarX size={48} className="text-gray-200" />
            </div>
            <h3 className="text-cv-dark text-xl font-black uppercase italic tracking-tighter">Agenda Vazia</h3>
            <p className="text-gray-400 font-bold text-[10px] uppercase mt-2 tracking-[0.2em]">Nenhum jogo para esta data</p>
            
            <Link href="/calendario" className="mt-10 bg-cv-dark text-white px-10 py-4 rounded-[2rem] text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-cv-green hover:text-black transition-all">
              Voltar ao Dia de Hoje
            </Link>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}

export default function CalendarPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <CalendarContent />
    </Suspense>
  );
}