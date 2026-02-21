"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import api from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Settings, 
  Bell, 
  Globe, 
  ShieldCheck, 
  HelpCircle, 
  LogOut, 
  Plus,
  Loader2,
  CheckCircle2
} from "lucide-react";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfileData() {
      try {
        // Busca as notificações reais que criámos via CURL
        const res = await api.get("/notifications");
        setNotifications(res.data.data || []);
      } catch (err) {
        console.error("Erro ao carregar perfil:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProfileData();
  }, []);

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Loader2 className="text-cv-green animate-spin" size={40} />
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--color-cv-light)] pb-24">
      <Header />

      <main className="container mx-auto px-6 py-8">
        {/* Cabeçalho do Perfil */}
        <div className="bg-white rounded-[3rem] p-8 shadow-sm border border-gray-50 flex flex-col items-center relative mb-10">
           <button className="absolute top-6 right-6 p-3 bg-gray-50 rounded-2xl text-gray-400 hover:text-cv-dark transition-colors">
             <Settings size={20} />
           </button>

           <div className="w-24 h-24 bg-gray-100 rounded-[2.5rem] flex items-center justify-center relative mb-4">
              <span className="text-2xl font-black text-gray-300 uppercase">
                {user?.name?.substring(0, 2)}
              </span>
              <div className="absolute -bottom-1 -right-1 bg-cv-green text-black p-1.5 rounded-lg border-4 border-white">
                <CheckCircle2 size={14} fill="currentColor" />
              </div>
           </div>

           <h1 className="text-xl font-black text-cv-dark uppercase italic">{user?.name}</h1>
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
             {user?.email} <span className="mx-2 text-gray-200">•</span> <span className="text-cv-green">PRO</span>
           </p>
        </div>

        {/* Equipas Favoritas */}
        <div className="mb-10">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6 ml-2">Equipas Favoritas</h3>
          <div className="flex gap-4">
            <FavoriteTeamCircle name="Mindelense" color="bg-[#1A3A8A]" />
            <FavoriteTeamCircle name="Sporting" color="bg-[#006633]" />
            <FavoriteTeamCircle name="Académica" color="bg-[#CC0000]" />
            <button className="w-16 h-16 rounded-full border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-300 hover:border-cv-green hover:text-cv-green transition-all">
              <Plus size={24} />
            </button>
          </div>
        </div>

        {/* Definições da Conta */}
        <div className="mb-10">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6 ml-2">Definições da Conta</h3>
          <div className="space-y-3">
            <MenuOption 
              icon={<Bell size={20} />} 
              label="Notificações" 
              hasToggle 
              badge={notifications.filter(n => !n.isRead).length} 
            />
            <MenuOption icon={<Globe size={20} />} label="Idioma: Português" hasArrow />
            <MenuOption icon={<ShieldCheck size={20} />} label="Segurança & Privacidade" hasArrow />
            <MenuOption icon={<HelpCircle size={20} />} label="Centro de Suporte" hasArrow />
          </div>
        </div>

        {/* Botão Sair */}
        <button 
          onClick={logout}
          className="w-full bg-white border border-gray-100 p-5 rounded-[2rem] flex items-center justify-center gap-3 text-red-500 font-black text-xs uppercase tracking-widest hover:bg-red-50 transition-all shadow-sm"
        >
          <LogOut size={20} />
          Sair da Conta
        </button>
        
        <div className="text-center mt-8">
           <p className="text-[8px] font-bold text-gray-300 uppercase tracking-[0.5em]">Cvsports Version 1.0.0</p>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}

// Sub-componentes
function FavoriteTeamCircle({ name, color }: any) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className={`w-16 h-16 ${color} rounded-full flex items-center justify-center shadow-lg border-4 border-white`}>
        <span className="text-[8px] font-black text-white/50">LOGO</span>
      </div>
      <span className="text-[8px] font-black text-gray-400 uppercase">{name}</span>
    </div>
  );
}

function MenuOption({ icon, label, hasToggle = false, hasArrow = false, badge = 0 }: any) {
  return (
    <div className="bg-white p-5 rounded-[2rem] flex items-center justify-between shadow-sm border border-gray-50 group hover:border-cv-green/20 transition-all cursor-pointer">
      <div className="flex items-center gap-4">
        <div className="text-gray-400 group-hover:text-cv-green transition-colors">{icon}</div>
        <span className="text-xs font-black text-cv-dark uppercase tracking-tight">{label}</span>
      </div>
      
      {hasToggle && (
        <div className="flex items-center gap-3">
          {badge > 0 && <span className="bg-cv-green text-black text-[9px] font-black px-2 py-0.5 rounded-full">{badge}</span>}
          <div className="w-10 h-5 bg-cv-green rounded-full relative">
            <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      )}

      {hasArrow && <div className="text-gray-300 w-5 flex justify-end">›</div>}
    </div>
  );
}