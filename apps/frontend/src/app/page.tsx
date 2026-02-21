"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import MatchCard from "@/components/MatchCard";
import CompetitionHeader from "@/components/CompetitionHeader";
import api from "@/lib/api";
import { useWebSocket } from "@/hooks/useWebSocket";
import { Loader2, Zap, Star } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const [matches, setMatches] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any>({ teams: [], competitions: [] });
  const [loading, setLoading] = useState(true);
  
  const { liveData } = useWebSocket(null);

  useEffect(() => {
    async function loadData() {
      try {
        const matchRes = await api.get("/matches");
        setMatches(matchRes.data.data || []);
        if (isAuthenticated) {
          const favRes = await api.get("/favorites/mine");
          const favs = favRes.data.data;
          setFavorites({
            teams: favs.map((f: any) => f.teamId).filter(Boolean),
            competitions: favs.map((f: any) => f.competitionId).filter(Boolean)
          });
        }
      } catch (err) { console.error(err); } finally { setLoading(false); }
    }
    loadData();
  }, [isAuthenticated]);

  useEffect(() => {
    if (liveData) {
      setMatches((prev) => prev.map((m) => m.id === liveData.matchId ? { ...m, ...liveData } : m));
    }
  }, [liveData]);

  // Lógica de Agrupamento e Ordenação
  const grouped = matches.reduce((acc: any, match: any) => {
    const name = match.competition.name;
    if (!acc[name]) acc[name] = { 
      matches: [], 
      isFav: favorites.competitions.includes(match.competition.id) 
    };
    acc[name].matches.push(match);
    return acc;
  }, {});

  const sortedComps = Object.keys(grouped).sort((a, b) => (grouped[a].isFav ? -1 : 1));
  const featuredMatch = matches.find(m => m.status === 'LIVE') || matches[0];

  if (loading) return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-cv-green font-black animate-pulse">
      <Zap className="mb-4" size={48} /> CVSPORTS LIVE...
    </div>
  );

  return (
    <div className="min-h-screen bg-app-bg pb-32 transition-colors duration-500">
      <Header />
      <main className="container mx-auto px-4 py-6">
        
        {/* Banner de Status Real-time */}
        <div className="flex items-center justify-between mb-8 bg-app-surface p-4 rounded-3xl border border-app-border shadow-sm">
          <div className="flex items-center gap-3">
             <div className="w-2.5 h-2.5 bg-cv-green rounded-full animate-ping"></div>
             <span className="text-[10px] font-black uppercase tracking-widest text-app-text italic">Tempo Real Ativo</span>
          </div>
          {isAuthenticated && (
            <div className="flex items-center gap-2 text-cv-green bg-cv-green/10 px-3 py-1 rounded-full border border-cv-green/20">
               <Star size={10} fill="currentColor" />
               <span className="text-[8px] font-black uppercase">Favoritos</span>
            </div>
          )}
        </div>

        {/* JOGO EM DESTAQUE (RESTAURADO) */}
        {featuredMatch && (
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-6 bg-cv-green rounded-full"></div>
              <h2 className="font-black text-xs uppercase tracking-widest text-app-text-muted">Em Destaque</h2>
            </div>

            <div className="relative bg-black rounded-[3rem] p-8 text-white overflow-hidden shadow-2xl border border-white/5">
              <div className="absolute top-0 right-0 p-6 opacity-10 font-black text-8xl italic leading-none">
                {featuredMatch.status === 'LIVE' ? featuredMatch.liveMinute : 'VS'}
              </div>
              <div className="text-center mb-10">
                <span className="bg-cv-green/10 text-cv-green text-[9px] font-black px-5 py-2 rounded-xl border border-cv-green/20 tracking-[0.2em] uppercase">
                  {featuredMatch.competition.name}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-center relative z-10">
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-20 h-20 bg-cv-gray rounded-3xl mb-4 flex items-center justify-center border border-white/5 relative">
                    {favorites.teams.includes(featuredMatch.homeTeam.id) && <Star size={14} className="absolute -top-2 -left-2 text-cv-green fill-cv-green" />}
                    <span className="text-[8px] text-gray-600 font-black italic">LOGO</span>
                  </div>
                  <h3 className="font-black text-xs uppercase leading-tight">{featuredMatch.homeTeam.name}</h3>
                </div>
                <div className="flex flex-col items-center px-4">
                  <div className="text-6xl font-black italic tracking-tighter mb-2">{featuredMatch.homeScore} : {featuredMatch.awayScore}</div>
                  <div className={`px-4 py-1.5 rounded-full text-[10px] font-black border ${featuredMatch.status === 'LIVE' ? 'bg-cv-green/10 text-cv-green border-cv-green/20 animate-pulse' : 'bg-white/5 text-gray-500'}`}>
                    {featuredMatch.status === 'LIVE' ? `${featuredMatch.liveMinute}' LIVE` : featuredMatch.status}
                  </div>
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-20 h-20 bg-cv-gray rounded-3xl mb-4 flex items-center justify-center border border-white/5 relative">
                    {favorites.teams.includes(featuredMatch.awayTeam.id) && <Star size={14} className="absolute -top-2 -right-2 text-cv-green fill-cv-green" />}
                    <span className="text-[8px] text-gray-600 font-black italic">LOGO</span>
                  </div>
                  <h3 className="font-black text-xs uppercase leading-tight">{featuredMatch.awayTeam.name}</h3>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LISTAGEM AGRUPADA */}
        {sortedComps.map((name) => (
          <section key={name} className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <CompetitionHeader name={name} />
              {grouped[name].isFav && <Star size={16} className="text-cv-green fill-cv-green" />}
            </div>
            <div className="flex flex-col gap-2">
              {grouped[name].matches.map((match: any) => (
                <MatchCard 
                  key={match.id}
                  homeTeam={match.homeTeam}
                  awayTeam={match.awayTeam}
                  homeScore={match.homeScore}
                  awayScore={match.awayScore}
                  isLive={match.status === 'LIVE'}
                  status={match.status === 'LIVE' ? `${match.liveMinute}'` : match.status}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
      <BottomNav />
    </div>
  );
}