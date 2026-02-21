"use client";

import React, { useEffect, useState, use } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import api from "@/lib/api";
import { ChevronLeft, Share2, Award, MapPin, Loader2, Star } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function TeamProfilePage({ params }: any) {
  const resolvedParams: any = use(params);
  const id = resolvedParams.id;
  const { isAuthenticated } = useAuth();

  const [team, setTeam] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    async function fetchTeamData() {
      if (!id || id === "undefined") return;
      try {
        const response = await api.get(`/teams/${id}`);
        setTeam(response.data.data);
        
        // Verifica se é favorito (opcional: o backend poderia enviar isto no objeto team)
        if (isAuthenticated) {
          const favs = await api.get('/favorites/mine');
          const found = favs.data.data.some((f: any) => f.teamId === id);
          setIsFavorite(found);
        }
      } catch (err) {
        console.error("Erro ao buscar equipa:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTeamData();
  }, [id, isAuthenticated]);

  const toggleFavorite = async () => {
    if (!isAuthenticated) return alert("Faz login para adicionar aos favoritos!");
    try {
      const res = await api.post('/favorites/toggle', { type: 'team', id });
      setIsFavorite(res.data.data.favorited);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center"><Loader2 className="text-cv-green animate-spin" size={40} /></div>;
  if (!team) return <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-10 text-center"><p className="text-cv-green font-black mb-4">EQUIPA NÃO ENCONTRADA</p><Link href="/" className="cv-button">VOLTAR AO INÍCIO</Link></div>;

  const squad = {
    GRD: team.players?.filter((tp: any) => tp.player.position === 'GK') || [],
    DEF: team.players?.filter((tp: any) => tp.player.position === 'DEF') || [],
    MED: team.players?.filter((tp: any) => tp.player.position === 'MID') || [],
    AV: team.players?.filter((tp: any) => tp.player.position === 'FWD') || [],
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] pb-24">
      <div className="relative bg-[#1A3A8A] h-72 rounded-b-[3rem] overflow-hidden">
        <div className="absolute top-6 left-4 right-4 flex justify-between z-20">
          <Link href="/" className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white"><ChevronLeft /></Link>
          <div className="flex gap-2">
            <button onClick={toggleFavorite} className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white">
              <Star size={20} className={isFavorite ? "text-cv-green fill-cv-green" : "text-white"} />
            </button>
            <button className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center text-white"><Share2 size={20} /></button>
          </div>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-4">
          <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl mb-4 text-gray-300 font-black text-[8px]">LOGO</div>
          <h1 className="text-2xl font-black text-white uppercase italic">{team.name}</h1>
          <div className="flex gap-4 mt-2">
             <span className="flex items-center gap-1 text-[8px] font-black text-white/60 uppercase"><Award size={10} className="text-cv-green" /> 12 Títulos</span>
             <span className="flex items-center gap-1 text-[8px] font-black text-white/60 uppercase"><MapPin size={10} className="text-cv-green" /> {team.region?.name}</span>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-6 relative z-30 -mt-8">
        <div className="flex justify-center gap-4 mb-10">
          <StatCircle value="1º" label="POSIÇÃO" active />
          <StatCircle value="85%" label="VITÓRIAS" />
          <StatCircle value="2.4" label="GOLOS/JOGO" />
        </div>

        <div className="space-y-8">
          <SquadSection title="GRANDE ÁREA" players={squad.GRD} />
          <SquadSection title="DEFESA" players={squad.DEF} />
          <SquadSection title="MEIO-CAMPO" players={squad.MED} />
          <SquadSection title="ATAQUE" players={squad.AV} />
        </div>
      </main>
      <BottomNav />
    </div>
  );
}

function StatCircle({ value, label, active = false }: any) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center shadow-xl ${active ? "bg-black border-cv-green" : "bg-black border-white/5"}`}>
        <span className={`text-sm font-black italic ${active ? "text-cv-green" : "text-white"}`}>{value}</span>
      </div>
      <span className="text-[7px] font-black text-gray-400 uppercase tracking-tighter">{label}</span>
    </div>
  );
}

function SquadSection({ title, players }: any) {
  return (
    <div>
      <h3 className="text-[10px] font-black text-cv-green uppercase tracking-widest mb-4 flex items-center gap-2">{title} <span className="h-[1px] flex-1 bg-gray-200"></span></h3>
      <div className="flex flex-col gap-3">
        {players.map((item: any) => (
          <Link key={item.player.id} href={`/jogador/${item.player.id}`} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-gray-50 hover:border-cv-green/20 transition-all">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black text-gray-300 w-4">#?</span>
              <span className="text-xs font-black text-cv-dark uppercase italic">{item.player.firstName} {item.player.lastName}</span>
            </div>
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{item.player.position}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}