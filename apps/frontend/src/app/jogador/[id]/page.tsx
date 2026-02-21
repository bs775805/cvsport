"use client";

import React, { useEffect, useState, use } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import api from "@/lib/api";
import CareerTimeline from "@/components/CareerTimeline";
import { ChevronLeft, Star, TrendingUp, Loader2, Share2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function PlayerProfilePage({ params }: any) {
  const resolvedParams: any = use(params);
  const id = resolvedParams.id;
  const { isAuthenticated } = useAuth();

  const [player, setPlayer] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    async function fetchPlayerData() {
      if (!id || id === "undefined") return;
      try {
        const response = await api.get(`/players/${id}`);
        setPlayer(response.data.data);

        if (isAuthenticated) {
          const favs = await api.get('/favorites/mine');
          const found = favs.data.data.some((f: any) => f.playerId === id);
          setIsFavorite(found);
        }
      } catch (err) {
        console.error("Erro ao buscar jogador:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPlayerData();
  }, [id, isAuthenticated]);

  const toggleFavorite = async () => {
    if (!isAuthenticated) return alert("Faz login para favoritar este jogador!");
    try {
      const res = await api.post('/favorites/toggle', { type: 'player', id });
      setIsFavorite(res.data.data.favorited);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader2 className="text-cv-green animate-spin" size={40} />
    </div>
  );

  if (!player) return <div className="p-10 text-center">Jogador não encontrado.</div>;

  const career = player.teams?.map((t: any) => ({
    years: `${t.season}`,
    club: t.team.name,
    stats: player.position,
    isCurrent: t.season === 2025
  })) || [];

  const playerAge = new Date().getFullYear() - new Date(player.birthDate).getFullYear();

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-24">
      <div className="relative bg-black h-[420px] rounded-b-[4rem] overflow-hidden shadow-2xl">
        <div className="absolute top-6 left-4 right-4 flex justify-between z-20">
          <button onClick={() => window.history.back()} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white"><ChevronLeft /></button>
          <div className="flex gap-2">
            <button onClick={toggleFavorite} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center">
              <Star size={20} className={isFavorite ? "text-cv-green fill-cv-green" : "text-white"} />
            </button>
            <button className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white"><Share2 size={20} /></button>
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-52 h-52 rounded-[3rem] border-2 border-cv-green p-2 relative shadow-[0_0_30px_rgba(0,255,0,0.2)]">
             <div className="w-full h-full bg-cv-gray rounded-[2.5rem] flex items-center justify-center text-cv-light/10 font-black text-4xl italic">FOTO</div>
             <div className="absolute -bottom-2 -right-2 bg-cv-green text-black text-[12px] font-black px-4 py-2 rounded-xl shadow-lg">{player.position}</div>
          </div>
        </div>

        <div className="absolute bottom-10 left-0 right-0 text-center flex flex-col items-center">
          <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter leading-none">
            {player.firstName} {player.lastName}
          </h1>
          <div className="mt-5 bg-white/5 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
            <p className="text-[10px] font-black text-cv-green uppercase tracking-[0.2em]">
              {player.nationality} <span className="text-white/20 mx-2">•</span> {playerAge} ANOS
            </p>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 mt-10">
        <div className="bg-cv-dark rounded-[2.5rem] p-7 text-white flex items-center justify-between mb-8 shadow-xl border border-white/5">
          <div>
            <p className="text-[9px] font-black uppercase text-cv-green tracking-widest mb-1">Valor de Mercado</p>
            <h2 className="text-2xl font-black italic">€1.2M <span className="text-[10px] text-gray-500 not-italic text-xs ml-1">estimado</span></h2>
          </div>
          <div className="w-12 h-12 bg-cv-green/10 rounded-2xl flex items-center justify-center">
             <TrendingUp size={24} className="text-cv-green" />
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-8 px-2 flex items-center gap-3">
             Histórico de Carreira <span className="h-[1px] flex-1 bg-gray-100"></span>
          </h3>
          <CareerTimeline items={career} />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}